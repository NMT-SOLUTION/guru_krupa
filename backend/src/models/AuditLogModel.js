import { BaseModel } from './BaseModel.js';

export class AuditLogModel extends BaseModel {
  static toDTO(row) {
    if (!row) return null;
    const metadata =
      typeof row.metadata === 'string'
        ? JSON.parse(row.metadata)
        : row.metadata || {};
    return {
      id: row.id,
      actorUserId: row.actor_user_id,
      actorEmail: row.actor_email,
      actorRole: row.actor_role,
      action: row.action,
      resource: row.resource,
      resourceId: row.resource_id || '',
      severity: row.severity,
      ipAddress: row.ip_address || '',
      requestId: row.request_id || '',
      metadata,
      createdAt: this.toIso(row.created_at),
    };
  }
}
