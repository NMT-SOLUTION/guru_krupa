import { sendCreated, sendSuccess } from '../helpers/apiResponse.js';
import { asyncHandler } from '../helpers/asyncHandler.js';

export function createCrudController(service, label) {
  return {
    list: asyncHandler(async (_req, res) => {
      const items = await service.list({ activeOnly: false });
      return sendSuccess(res, { data: items });
    }),

    getById: asyncHandler(async (req, res) => {
      const item = await service.getById(req.params.id);
      return sendSuccess(res, { data: item });
    }),

    create: asyncHandler(async (req, res) => {
      const item = await service.create(req.body, req.user, req.context);
      return sendCreated(res, item, `${label} created successfully.`);
    }),

    update: asyncHandler(async (req, res) => {
      const item = await service.update(
        req.params.id,
        req.body,
        req.user,
        req.context
      );
      return sendSuccess(res, {
        data: item,
        message: `${label} updated successfully.`,
      });
    }),

    remove: asyncHandler(async (req, res) => {
      await service.remove(req.params.id, req.user, req.context);
      return sendSuccess(res, {
        data: { id: req.params.id },
        message: `${label} deleted successfully.`,
      });
    }),

    reorder: asyncHandler(async (req, res) => {
      const items = await service.reorder(req.body.ids, req.user, req.context);
      return sendSuccess(res, {
        data: items,
        message: `${label} order updated.`,
      });
    }),
  };
}
