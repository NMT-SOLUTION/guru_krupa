import { hasPermission } from '../config/security.js';
import { ForbiddenError, UnauthorizedError } from '../helpers/AppError.js';
import { auditService } from '../services/AuditService.js';

export function requirePermission(...requiredPermissions) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new UnauthorizedError('Authentication required.'));
    }

    const allowed = requiredPermissions.every((perm) =>
      hasPermission(req.user.role, perm)
    );

    if (!allowed) {
      auditService.log({
        actor: req.user,
        context: req.context,
        action: 'RBAC_ACCESS_DENIED',
        resource: req.originalUrl,
        severity: 'warning',
        metadata: {
          role: req.user.role,
          requiredPermissions,
        },
      });
      return next(
        new ForbiddenError(
          'You do not have permission to perform this action.'
        )
      );
    }

    return next();
  };
}

export function requireRole(...allowedRoles) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new UnauthorizedError('Authentication required.'));
    }
    if (!allowedRoles.includes(req.user.role)) {
      auditService.log({
        actor: req.user,
        context: req.context,
        action: 'RBAC_ROLE_DENIED',
        resource: req.originalUrl,
        severity: 'warning',
        metadata: { role: req.user.role, allowedRoles },
      });
      return next(
        new ForbiddenError('Your role is not authorized for this resource.')
      );
    }
    return next();
  };
}
