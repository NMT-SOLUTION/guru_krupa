import { sendSuccess } from '../helpers/apiResponse.js';
import { asyncHandler } from '../helpers/asyncHandler.js';
import { dashboardService } from '../services/DashboardService.js';

export const dashboardController = {
  getOverview: asyncHandler(async (req, res) => {
    const data = await dashboardService.getOverview(req.user);
    return sendSuccess(res, { data });
  }),
};
