import { sendCreated, sendSuccess } from '../helpers/apiResponse.js';
import { asyncHandler } from '../helpers/asyncHandler.js';
import { userService } from '../services/UserService.js';

export const userController = {
  list: asyncHandler(async (_req, res) => {
    const users = await userService.list();
    return sendSuccess(res, { data: users });
  }),

  create: asyncHandler(async (req, res) => {
    const created = await userService.create(req.body, req.user, req.context);
    return sendCreated(res, created, 'Admin user created.');
  }),

  update: asyncHandler(async (req, res) => {
    const updated = await userService.update(
      req.params.id,
      req.body,
      req.user,
      req.context
    );
    return sendSuccess(res, {
      data: updated,
      message: 'User updated.',
    });
  }),

  remove: asyncHandler(async (req, res) => {
    await userService.remove(req.params.id, req.user, req.context);
    return sendSuccess(res, {
      data: { id: req.params.id },
      message: 'User deleted.',
    });
  }),
};
