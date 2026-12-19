import { checkDatabaseHealth, getDatabaseInfo } from '../config/database.js';
import { sendCreated, sendSuccess } from '../helpers/apiResponse.js';
import { asyncHandler } from '../helpers/asyncHandler.js';
import { enquiryService } from '../services/EnquiryService.js';
import { siteContentService } from '../services/SiteContentService.js';

export const publicController = {
  health: asyncHandler(async (_req, res) => {
    const dbOk = await checkDatabaseHealth();
    return sendSuccess(res, {
      statusCode: dbOk ? 200 : 503,
      data: {
        status: dbOk ? 'ok' : 'degraded',
        timestamp: new Date().toISOString(),
        database: {
          connected: dbOk,
          engine: getDatabaseInfo().engine,
        },
      },
    });
  }),

  getSiteContent: asyncHandler(async (_req, res) => {
    const payload = await siteContentService.getPublicSitePayload();
    return sendSuccess(res, { data: payload });
  }),

  submitEnquiry: asyncHandler(async (req, res) => {
    const created = await enquiryService.submitPublic(req.body, req.context);
    return sendCreated(
      res,
      created,
      'Thank you! Your enquiry has been securely received.'
    );
  }),
};
