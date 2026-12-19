import { env } from './env.js';

export const ROLES = Object.freeze({
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  EDITOR: 'editor',
  VIEWER: 'viewer',
});

export const PERMISSIONS = Object.freeze({
  DASHBOARD_READ: 'dashboard:read',
  CONTENT_READ: 'content:read',
  CONTENT_WRITE: 'content:write',
  CONTENT_DELETE: 'content:delete',
  CONTENT_PUBLISH: 'content:publish',
  ENQUIRIES_READ: 'enquiries:read',
  ENQUIRIES_WRITE: 'enquiries:write',
  ENQUIRIES_DELETE: 'enquiries:delete',
  UPLOADS_WRITE: 'uploads:write',
  USERS_READ: 'users:read',
  USERS_MANAGE: 'users:manage',
  AUDIT_READ: 'audit:read',
  BACKUP_READ: 'backup:read',
  BACKUP_MANAGE: 'backup:manage',
  BACKUP_RESTORE: 'backup:restore',
  PRIVACY_MANAGE: 'privacy:manage',
});

export const ROLE_PERMISSIONS = Object.freeze({
  [ROLES.SUPER_ADMIN]: Object.values(PERMISSIONS),
  [ROLES.ADMIN]: [
    PERMISSIONS.DASHBOARD_READ,
    PERMISSIONS.CONTENT_READ,
    PERMISSIONS.CONTENT_WRITE,
    PERMISSIONS.CONTENT_DELETE,
    PERMISSIONS.CONTENT_PUBLISH,
    PERMISSIONS.ENQUIRIES_READ,
    PERMISSIONS.ENQUIRIES_WRITE,
    PERMISSIONS.ENQUIRIES_DELETE,
    PERMISSIONS.UPLOADS_WRITE,
    PERMISSIONS.USERS_READ,
    PERMISSIONS.USERS_MANAGE,
    PERMISSIONS.AUDIT_READ,
    PERMISSIONS.BACKUP_READ,
    PERMISSIONS.BACKUP_MANAGE,
    PERMISSIONS.PRIVACY_MANAGE,
  ],
  [ROLES.EDITOR]: [
    PERMISSIONS.DASHBOARD_READ,
    PERMISSIONS.CONTENT_READ,
    PERMISSIONS.CONTENT_WRITE,
    PERMISSIONS.CONTENT_DELETE,
    PERMISSIONS.CONTENT_PUBLISH,
    PERMISSIONS.ENQUIRIES_READ,
    PERMISSIONS.ENQUIRIES_WRITE,
    PERMISSIONS.UPLOADS_WRITE,
  ],
  [ROLES.VIEWER]: [
    PERMISSIONS.DASHBOARD_READ,
    PERMISSIONS.CONTENT_READ,
    PERMISSIONS.ENQUIRIES_READ,
  ],
});

export function hasPermission(role, permission) {
  const allowed = ROLE_PERMISSIONS[role];
  return Array.isArray(allowed) && allowed.includes(permission);
}

export const REFRESH_COOKIE_NAME = 'gk_refresh_token';

export function getRefreshCookieOptions() {
  return {
    httpOnly: true,
    secure: env.IS_PROD,
    sameSite: env.IS_PROD ? 'strict' : 'lax',
    path: '/api/v1/auth',
    maxAge: env.JWT_REFRESH_TTL_DAYS * 24 * 60 * 60 * 1000,
  };
}

export const GALLERY_MAX_PHOTOS = 100;

export const ALLOWED_IMAGE_MIME_TYPES = Object.freeze([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

export const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{10,128}$/;

export const PASSWORD_POLICY_MESSAGE =
  'Password must be 10-128 characters and include uppercase, lowercase, number, and special character.';
