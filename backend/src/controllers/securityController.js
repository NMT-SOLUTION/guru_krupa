import { sendCreated, sendSuccess } from '../helpers/apiResponse.js';
import { asyncHandler } from '../helpers/asyncHandler.js';
import { buildPaginationMeta, parsePagination } from '../helpers/pagination.js';
import { auditService } from '../services/AuditService.js';
import { backupService } from '../services/BackupService.js';

export const securityController = {
  listAuditLogs: asyncHandler(async (req, res) => {
    const { page, limit, offset } = parsePagination(req.query, { limit: 25 });
    const severity = String(req.query.severity || 'all');
    const action = String(req.query.action || '').trim();

    const { items, total } = await auditService.list({
      severity,
      action,
      limit,
      offset,
    });
    return sendSuccess(res, {
      data: items,
      meta: buildPaginationMeta(total, page, limit),
    });
  }),

  listBackups: asyncHandler(async (_req, res) => {
    const backups = await backupService.list();
    return sendSuccess(res, { data: backups });
  }),

  createBackup: asyncHandler(async (req, res) => {
    const backup = await backupService.createBackup(req.user, req.context);
    return sendCreated(res, backup, 'Checksum-verified backup created.');
  }),

  restoreBackup: asyncHandler(async (req, res) => {
    const restored = await backupService.restoreBackup(
      req.params.id,
      req.user,
      req.context
    );
    return sendSuccess(res, {
      data: restored,
      message: 'Database restored cleanly from verified backup.',
    });
  }),
};
