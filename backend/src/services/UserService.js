import { ROLES } from '../config/security.js';
import {
  BadRequestError,
  ConflictError,
  ForbiddenError,
  NotFoundError,
} from '../helpers/AppError.js';
import { hashPassword } from '../helpers/crypto.js';
import { UserModel } from '../models/UserModel.js';
import { refreshTokenRepository } from '../repositories/RefreshTokenRepository.js';
import { userRepository } from '../repositories/UserRepository.js';
import { auditService } from './AuditService.js';

export class UserService {
  constructor(users = userRepository, audit = auditService) {
    this.users = users;
    this.audit = audit;
  }

  async list() {
    const rows = await this.users.findAll();
    return rows.map((row) => UserModel.toPublicDTO(row));
  }

  async create({ fullName, email, password, role }, actor, context) {
    if (role === ROLES.SUPER_ADMIN && actor.role !== ROLES.SUPER_ADMIN) {
      throw new ForbiddenError('Only a Super Admin can assign the super_admin role.');
    }

    const existing = await this.users.findByEmail(email);
    if (existing) {
      throw new ConflictError('A user with this email already exists.');
    }

    const passwordHash = await hashPassword(password);
    const created = await this.users.create({
      full_name: fullName,
      email: email.toLowerCase().trim(),
      password_hash: passwordHash,
      role,
      is_active: true,
    });

    await this.audit.log({
      actor,
      context,
      action: 'USER_CREATED',
      resource: 'user',
      resourceId: created.id,
      severity: 'warning',
      metadata: { role, email: created.email },
    });

    return UserModel.toPublicDTO(created);
  }

  async update(id, { fullName, role, isActive, unlock }, actor, context) {
    const target = await this.users.findById(id);
    if (!target) throw new NotFoundError('User');

    if (
      target.role === ROLES.SUPER_ADMIN &&
      actor.role !== ROLES.SUPER_ADMIN
    ) {
      throw new ForbiddenError('Cannot modify a Super Admin account.');
    }
    if (role === ROLES.SUPER_ADMIN && actor.role !== ROLES.SUPER_ADMIN) {
      throw new ForbiddenError('Only a Super Admin can promote to super_admin.');
    }
    if (target.id === actor.id && isActive === false) {
      throw new BadRequestError('You cannot deactivate your own account.');
    }

    const updatePayload = {};
    if (fullName !== undefined) updatePayload.full_name = fullName;
    if (role !== undefined) updatePayload.role = role;
    if (isActive !== undefined) updatePayload.is_active = isActive;
    if (unlock) {
      updatePayload.failed_login_attempts = 0;
      updatePayload.locked_until = null;
    }

    const updated = await this.users.updateById(id, updatePayload);
    if (isActive === false) {
      await refreshTokenRepository.revokeAllForUser(id);
    }

    await this.audit.log({
      actor,
      context,
      action: 'USER_UPDATED',
      resource: 'user',
      resourceId: id,
      severity: 'warning',
      metadata: { role: updated.role, isActive: updated.is_active, unlock: Boolean(unlock) },
    });

    return UserModel.toPublicDTO(updated);
  }

  async remove(id, actor, context) {
    const target = await this.users.findById(id);
    if (!target) throw new NotFoundError('User');
    if (target.id === actor.id) {
      throw new BadRequestError('You cannot delete your own account.');
    }
    if (target.role === ROLES.SUPER_ADMIN) {
      throw new ForbiddenError('Super Admin accounts cannot be deleted directly.');
    }

    await refreshTokenRepository.revokeAllForUser(id);
    await this.users.deleteById(id);

    await this.audit.log({
      actor,
      context,
      action: 'USER_DELETED',
      resource: 'user',
      resourceId: id,
      severity: 'critical',
      metadata: { deletedEmail: target.email },
    });

    return UserModel.toPublicDTO(target);
  }
}

export const userService = new UserService();
