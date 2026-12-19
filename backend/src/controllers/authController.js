import { getRefreshCookieOptions, REFRESH_COOKIE_NAME } from '../config/security.js';
import { sendSuccess } from '../helpers/apiResponse.js';
import { asyncHandler } from '../helpers/asyncHandler.js';
import { authService } from '../services/AuthService.js';

export const authController = {
  login: asyncHandler(async (req, res) => {
    const result = await authService.login(req.body, req.context);
    res.cookie(
      REFRESH_COOKIE_NAME,
      result.refreshToken,
      getRefreshCookieOptions()
    );
    return sendSuccess(res, {
      message: 'Signed in successfully.',
      data: {
        accessToken: result.accessToken,
        user: result.user,
      },
    });
  }),

  refresh: asyncHandler(async (req, res) => {
    const rawCookie = req.cookies?.[REFRESH_COOKIE_NAME];
    const result = await authService.refresh(rawCookie, req.context);
    res.cookie(
      REFRESH_COOKIE_NAME,
      result.refreshToken,
      getRefreshCookieOptions()
    );
    return sendSuccess(res, {
      data: {
        accessToken: result.accessToken,
        user: result.user,
      },
    });
  }),

  logout: asyncHandler(async (req, res) => {
    const rawCookie = req.cookies?.[REFRESH_COOKIE_NAME];
    await authService.logout(rawCookie, req.user || null, req.context);
    res.clearCookie(REFRESH_COOKIE_NAME, {
      ...getRefreshCookieOptions(),
      maxAge: undefined,
    });
    return sendSuccess(res, { message: 'Signed out successfully.' });
  }),

  me: asyncHandler(async (req, res) => {
    return sendSuccess(res, { data: { user: req.user } });
  }),

  changePassword: asyncHandler(async (req, res) => {
    await authService.changePassword(req.user.id, req.body, req.context);
    res.clearCookie(REFRESH_COOKIE_NAME, {
      ...getRefreshCookieOptions(),
      maxAge: undefined,
    });
    return sendSuccess(res, {
      message: 'Password changed successfully. Please sign in again.',
    });
  }),
};
