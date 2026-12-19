import { logger } from '../config/logger.js';
import { AuditLogModel } from '../models/AuditLogModel.js';
import { auditLogRepository } from '../repositories/AuditLogRepository.js';

export class AuditService {
  constructor(repo = auditLogRepository) {
    this.repo = repo;
  }

  async log({
    actor = null,
    context = {},
    action,
    resource,
    resourceId = '',
    severity = 'info',
    metadata = {},
  }) {
    try {
      await this.repo.record({
        actorUserId: actor?.id ?? null,
        actorEmail: actor?.email ?? context.actorEmail ?? 'anonymous',
        actorRole: actor?.role ?? 'public',
        action,
        resource,
        resourceId,
        severity,
        ipAddress: context.ip || '',
        userAgent: context.userAgent || '',
        requestId: context.requestId || '',
        metadata,
      });
    } catch (err) {
      logger.error('Failed to persist audit log', {
        action,
        resource,
        error: err.message,
      });
    }
  }

  async list(filters) {
    const { rows, total } = await this.repo.findPaginated(filters);
    return {
      items: AuditLogModel.mapMany(rows, (r) => AuditLogModel.toDTO(r)),
      total,
    };
  }

  async getSecuritySummary() {
    return this.repo.getSecuritySummary24h();
  }
}

export const auditService = new AuditService();
