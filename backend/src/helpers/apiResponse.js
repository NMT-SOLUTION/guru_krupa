export function sendSuccess(
  res,
  { data = null, message = 'OK', statusCode = 200, meta = undefined } = {}
) {
  const payload = {
    success: true,
    message,
    data,
    requestId: res.locals.requestId,
  };
  if (meta !== undefined) {
    payload.meta = meta;
  }
  return res.status(statusCode).json(payload);
}

export function sendCreated(res, data, message = 'Created') {
  return sendSuccess(res, { data, message, statusCode: 201 });
}

export function sendError(
  res,
  {
    message = 'Internal server error',
    statusCode = 500,
    code = 'INTERNAL_ERROR',
    details = undefined,
    requestId = undefined,
  } = {}
) {
  const payload = {
    success: false,
    error: {
      code,
      message,
      ...(details ? { details } : {}),
    },
    requestId: requestId || res.locals.requestId,
  };
  return res.status(statusCode).json(payload);
}
