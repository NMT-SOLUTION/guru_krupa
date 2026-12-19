import { sendSuccess } from '../helpers/apiResponse.js';
import { asyncHandler } from '../helpers/asyncHandler.js';
import { siteContentService } from '../services/SiteContentService.js';

export const siteContentController = {
  getBranding: asyncHandler(async (_req, res) => {
    return sendSuccess(res, { data: await siteContentService.getBranding() });
  }),

  updateBranding: asyncHandler(async (req, res) => {
    const data = await siteContentService.updateBranding(
      req.body,
      req.user,
      req.context
    );
    return sendSuccess(res, {
      data,
      message: 'Company branding and hero updated.',
    });
  }),

  getAbout: asyncHandler(async (_req, res) => {
    return sendSuccess(res, { data: await siteContentService.getAbout() });
  }),

  updateAbout: asyncHandler(async (req, res) => {
    const data = await siteContentService.updateAbout(
      req.body,
      req.user,
      req.context
    );
    return sendSuccess(res, {
      data,
      message: 'About Us content updated.',
    });
  }),

  getContact: asyncHandler(async (_req, res) => {
    return sendSuccess(res, { data: await siteContentService.getContact() });
  }),

  updateContact: asyncHandler(async (req, res) => {
    const data = await siteContentService.updateContact(
      req.body,
      req.user,
      req.context
    );
    return sendSuccess(res, {
      data,
      message: 'Contact & support details updated.',
    });
  }),

  publish: asyncHandler(async (req, res) => {
    const data = await siteContentService.publish(req.user, req.context);
    return sendSuccess(res, {
      data,
      message: 'All website changes published live.',
    });
  }),
};
