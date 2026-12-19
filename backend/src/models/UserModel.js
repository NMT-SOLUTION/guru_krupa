import { ROLE_PERMISSIONS } from '../config/security.js';
import { BaseModel } from './BaseModel.js';

export class UserModel extends BaseModel {
  static toPublicDTO(row) {
    if (!row) return null;
    return {
      id: row.id,
      fullName: row.full_name,
      email: row.email,
      role: row.role,
      permissions: ROLE_PERMISSIONS[row.role] || [],
      isActive: Boolean(row.is_active),
      failedLoginAttempts: Number(row.failed_login_attempts || 0),
      lockedUntil: this.toIso(row.locked_until),
      lastLoginAt: this.toIso(row.last_login_at),
      passwordChangedAt: this.toIso(row.password_changed_at),
      createdAt: this.toIso(row.created_at),
      updatedAt: this.toIso(row.updated_at),
    };
  }
}
