import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { logger } from '../config/logger.js';
import {
  BadRequestError,
  ForbiddenError,
  UnauthorizedError,
} from '../helpers/AppError.js';
import {
  hashPassword,
  randomToken,
  sha256,
  verifyPassword,
} from '../helpers/crypto.js';
import { UserModel } from '../models/UserModel.js';
import { refreshTokenRepository } from '../repositories/RefreshTokenRepository.js';
import { userRepository } from '../repositories/UserRepository.js';
import { auditService } from './AuditService.js';

export class AuthService {
  constructor(
    users = userRepository,
    refreshTokens = refreshTokenRepository,
    audit = auditService
  ) {
    this.users = users;
    this.refreshTokens = refreshTokens;
    this.audit = audit;
  }

  signAccessToken(user) {
    return jwt.sign(
      {
        sub: String(user.id),
        email: user.email,
        role: user.role,
        name: user.full_name,
      },
      env.JWT_ACCESS_SECRET,
      {
        expiresIn: env.JWT_ACCESS_TTL,
        issuer: 'gurukrupa-api',
        audience: 'gurukrupa-admin',
      }
    );
  }

  verifyAccessToken(token) {
    try {
      return jwt.verify(token, env.JWT_ACCESS_SECRET, {
        issuer: 'gurukrupa-api',
        audience: 'gurukrupa-admin',
      });
    } catch {
      throw new UnauthorizedError('Invalid or expired access token.');
    }
  }

  async issueSessionTokens(user, context = {}, familyId = null) {
    const accessToken = this.signAccessToken(user);
    const rawRefreshToken = randomToken(48);
    const tokenHash = sha256(rawRefreshToken);
    const expiresAt = new Date(
      Date.now() + env.JWT_REFRESH_TTL_DAYS * 24 * 60 * 60 * 1000
    );

    await this.refreshTokens.create({
      userId: user.id,
      tokenHash,
      familyId: familyId || crypto.randomUUID(),
      userAgent: context.userAgent,
      ipAddress: context.ip,
      expiresAt,
    });

    return { accessToken, refreshToken: rawRefreshToken };
  }

  async login({ email, password }, context = {}) {
    const normalizedEmail = email.toLowerCase().trim();
    const user = await this.users.findByEmail(normalizedEmail);

    if (!user) {
      await this.audit.log({
        context: { ...context, actorEmail: normalizedEmail },
        action: 'AUTH_LOGIN_FAILED',
        resource: 'auth',
        severity: 'warning',
        metadata: { reason: 'unknown_email' },
      });
      throw new UnauthorizedError('Invalid email or password.');
    }

    if (!user.is_active) {
      await this.audit.log({
        actor: user,
        context,
        action: 'AUTH_LOGIN_BLOCKED_INACTIVE',
        resource: 'auth',
        severity: 'warning',
      });
      throw new ForbiddenError('Account is disabled. Contact your administrator.');
    }

    if (user.locked_until && new Date(user.locked_until) > new Date()) {
      const remainingMins = Math.ceil(
        (new Date(user.locked_until).getTime() - Date.now()) / 60000
      );
      await this.audit.log({
        actor: user,
        context,
        action: 'AUTH_LOGIN_BLOCKED_LOCKED',
        resource: 'auth',
        severity: 'warning',
      });
      throw new UnauthorizedError(
        `Account temporarily locked due to repeated failed attempts. Try again in ${remainingMins} minute(s).`
      );
    }

    const valid = await verifyPassword(password, user.password_hash);
    if (!valid) {
      const attempts = Number(user.failed_login_attempts || 0) + 1;
      const shouldLock = attempts >= env.AUTH_MAX_FAILED_ATTEMPTS;
      const lockedUntil = shouldLock
        ? new Date(Date.now() + env.AUTH_LOCKOUT_MINUTES * 60 * 1000)
        : null;

      await this.users.recordFailedLogin(user.id, attempts, lockedUntil);
      await this.audit.log({
        actor: user,
        context,
        action: shouldLock ? 'AUTH_ACCOUNT_LOCKED' : 'AUTH_LOGIN_FAILED',
        resource: 'auth',
        severity: shouldLock ? 'critical' : 'warning',
        metadata: { attempts, locked: shouldLock },
      });

      if (shouldLock) {
        logger.security('Account locked due to brute-force threshold', {
          userId: user.id,
          ip: context.ip,
        });
      }
      throw new UnauthorizedError('Invalid email or password.');
    }

    const updatedUser = await this.users.recordSuccessfulLogin(user.id);
    const tokens = await this.issueSessionTokens(updatedUser, context);

    await this.audit.log({
      actor: updatedUser,
      context,
      action: 'AUTH_LOGIN_SUCCESS',
      resource: 'auth',
    });

    return {
      user: UserModel.toPublicDTO(updatedUser),
      ...tokens,
    };
  }

  async refresh(rawRefreshToken, context = {}) {
    if (!rawRefreshToken) {
      throw new UnauthorizedError('Refresh token missing.');
    }

    const tokenHash = sha256(rawRefreshToken);
    const stored = await this.refreshTokens.findByHash(tokenHash);
    if (!stored) {
      throw new UnauthorizedError('Invalid refresh session.');
    }

    // Token reuse detection: revoke entire token family immediately!
    if (stored.revoked_at) {
      await this.refreshTokens.revokeFamily(stored.family_id);
      logger.security('Refresh token reuse detected — family revoked', {
        userId: stored.user_id,
        familyId: stored.family_id,
        ip: context.ip,
      });
      await this.audit.log({
        context,
        action: 'AUTH_TOKEN_REUSE_DETECTED',
        resource: 'auth',
        resourceId: stored.user_id,
        severity: 'critical',
        metadata: { familyId: stored.family_id },
      });
      throw new UnauthorizedError(
        'Session compromised or expired. Please sign in again.'
      );
    }

    if (new Date(stored.expires_at) < new Date()) {
      await this.refreshTokens.revokeByHash(tokenHash);
      throw new UnauthorizedError('Refresh token expired. Please sign in again.');
    }

    const user = await this.users.findById(stored.user_id);
    if (!user || !user.is_active) {
      await this.refreshTokens.revokeFamily(stored.family_id);
      throw new UnauthorizedError('Account is no longer active.');
    }

    const nextTokens = await this.issueSessionTokens(
      user,
      context,
      stored.family_id
    );
    await this.refreshTokens.revokeByHash(
      tokenHash,
      sha256(nextTokens.refreshToken)
    );

    return {
      user: UserModel.toPublicDTO(user),
      ...nextTokens,
    };
  }

  async logout(rawRefreshToken, actor, context = {}) {
    if (rawRefreshToken) {
      const tokenHash = sha256(rawRefreshToken);
      const stored = await this.refreshTokens.findByHash(tokenHash);
      if (stored) {
        await this.refreshTokens.revokeFamily(stored.family_id);
      }
    }
    if (actor) {
      await this.audit.log({
        actor,
        context,
        action: 'AUTH_LOGOUT',
        resource: 'auth',
      });
    }
  }

  async changePassword(userId, { currentPassword, newPassword }, context = {}) {
    const user = await this.users.findById(userId);
    if (!user) throw new UnauthorizedError('User not found.');

    const matches = await verifyPassword(currentPassword, user.password_hash);
    if (!matches) {
      throw new BadRequestError('Current password is incorrect.');
    }

    const sameAsOld = await verifyPassword(newPassword, user.password_hash);
    if (sameAsOld) {
      throw new BadRequestError(
        'New password must be different from your current password.'
      );
    }

    const nextHash = await hashPassword(newPassword);
    await this.users.updateById(userId, {
      password_hash: nextHash,
      password_changed_at: new Date(),
    });
    await this.refreshTokens.revokeAllForUser(userId);

    await this.audit.log({
      actor: user,
      context,
      action: 'AUTH_PASSWORD_CHANGED',
      resource: 'user',
      resourceId: userId,
      severity: 'warning',
    });
  }
}

export const authService = new AuthService();
