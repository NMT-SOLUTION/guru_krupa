import { ROLE_PERMISSIONS } from '../config/security.js';
import { ForbiddenError, UnauthorizedError } from '../helpers/AppError.js';
import { userRepository } from '../repositories/UserRepository.js';
import { authService } from '../services/AuthService.js';

export async function authenticate(req, _res, next) {
  try {
    const authHeader = req.get('authorization') || '';
    if (!authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedError('Missing or malformed Authorization header.');
    }

    const token = authHeader.slice(7).trim();
    if (!token) {
      throw new UnauthorizedError('Access token is required.');
    }

    const payload = authService.verifyAccessToken(token);
    const userId = Number(payload.sub);
    const user = await userRepository.findById(userId);

    if (!user) {
      throw new UnauthorizedError('User session no longer exists.');
    }
    if (!user.is_active) {
      throw new ForbiddenError('Account has been deactivated.');
    }

    req.user = {
      id: user.id,
      email: user.email,
      fullName: user.full_name,
      role: user.role,
      permissions: ROLE_PERMISSIONS[user.role] || [],
    };
    return next();
  } catch (err) {
    return next(err);
  }
}
