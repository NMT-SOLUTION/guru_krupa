import { ROLES } from '../config/security.js';
import { sendSuccess } from '../helpers/apiResponse.js';
import { asyncHandler } from '../helpers/asyncHandler.js';
import { buildPaginationMeta, parsePagination } from '../helpers/pagination.js';
import { enquiryService } from '../services/EnquiryService.js';

export const enquiryController = {
  list: asyncHandler(async (req, res) => {
    const { page, limit, offset } = parsePagination(req.query);
    const status = String(req.query.status || 'all');
    const search = String(req.query.search || '').trim();
    const maskPii = req.user.role === ROLES.VIEWER;

    const { items, total } = await enquiryService.list({
      status,
      search,
      limit,
      offset,
      maskPii,
    });

    return sendSuccess(res, {
      data: items,
      meta: buildPaginationMeta(total, page, limit),
    });
  }),

  update: asyncHandler(async (req, res) => {
    const updated = await enquiryService.update(
      req.params.id,
      req.body,
      req.user,
      req.context
    );
    return sendSuccess(res, {
      data: updated,
      message: 'Enquiry updated.',
    });
  }),

  remove: asyncHandler(async (req, res) => {
    await enquiryService.remove(req.params.id, req.user, req.context);
    return sendSuccess(res, {
      data: { id: req.params.id },
      message: 'Enquiry deleted.',
    });
  }),

  privacyExport: asyncHandler(async (req, res) => {
    const records = await enquiryService.exportDataSubject(
      req.body,
      req.user,
      req.context
    );
    return sendSuccess(res, {
      data: records,
      message: `Exported ${records.length} matching subject record(s).`,
    });
  }),

  privacyAnonymize: asyncHandler(async (req, res) => {
    const result = await enquiryService.anonymizeDataSubject(
      req.body,
      req.user,
      req.context
    );
    return sendSuccess(res, {
      data: result,
      message: `Anonymized ${result.anonymizedCount} subject record(s).`,
    });
  }),

  privacyPurgeExpired: asyncHandler(async (req, res) => {
    const result = await enquiryService.purgeExpiredRetention(
      req.user,
      req.context
    );
    return sendSuccess(res, {
      data: result,
      message: `Retention sweep completed (${result.purgedCount} record(s) anonymized).`,
    });
  }),
};
