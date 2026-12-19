import { query } from '../config/database.js';

export class AuditLogRepository {
  async record({
    actorUserId = null,
    actorEmail = 'anonymous',
    actorRole = 'public',
    action,
    resource,
    resourceId = '',
    severity = 'info',
    ipAddress = '',
    userAgent = '',
    requestId = '',
    metadata = {},
  }) {
    const { rows } = await query(
      `INSERT INTO audit_logs (
        actor_user_id, actor_email, actor_role, action, resource,
        resource_id, severity, ip_address, user_agent, request_id, metadata
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11::jsonb)
      RETURNING *`,
      [
        actorUserId,
        actorEmail,
        actorRole,
        action,
        resource,
        String(resourceId || ''),
        severity,
        ipAddress,
        String(userAgent || '').slice(0, 250),
        requestId,
        JSON.stringify(metadata || {}),
      ]
    );
    return rows[0];
  }

  async findPaginated({ severity, action, limit = 30, offset = 0 }) {
    const conditions = [];
    const params = [];
    if (severity && severity !== 'all') {
      params.push(severity);
      conditions.push(`severity = $${params.length}`);
    }
    if (action) {
      params.push(`%${action}%`);
      conditions.push(`action ILIKE $${params.length}`);
    }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const countRes = await query(
      `SELECT COUNT(*)::int AS total FROM audit_logs ${where}`,
      params
    );
    const listParams = [...params, limit, offset];
    const { rows } = await query(
      `SELECT * FROM audit_logs ${where}
       ORDER BY created_at DESC, id DESC
       LIMIT $${listParams.length - 1} OFFSET $${listParams.length}`,
      listParams
    );
    return { rows, total: countRes.rows[0]?.total ?? 0 };
  }

  async getSecuritySummary24h() {
    const { rows } = await query(
      `SELECT
        COUNT(*) FILTER (WHERE action = 'AUTH_LOGIN_FAILED')::int AS failed_logins_24h,
        COUNT(*) FILTER (WHERE action = 'AUTH_ACCOUNT_LOCKED')::int AS lockouts_24h,
        COUNT(*) FILTER (WHERE severity = 'critical')::int AS critical_events_24h,
        COUNT(*) FILTER (WHERE severity = 'warning')::int AS warning_events_24h,
        COUNT(*)::int AS total_events_24h
       FROM audit_logs
       WHERE created_at > NOW() - INTERVAL '24 hours'`
    );
    return (
      rows[0] || {
        failed_logins_24h: 0,
        lockouts_24h: 0,
        critical_events_24h: 0,
        warning_events_24h: 0,
        total_events_24h: 0,
      }
    );
  }
}

export const auditLogRepository = new AuditLogRepository();
