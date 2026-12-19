import multer from 'multer';
import { logger } from '../config/logger.js';
import { AppError } from '../helpers/AppError.js';
import { sendError } from '../helpers/apiResponse.js';

export function notFoundHandler(req, res) {
  return sendError(res, {
    statusCode: 404,
    code: 'ROUTE_NOT_FOUND',
    message: `Route ${req.method} ${req.originalUrl} was not found.`,
    requestId: req.requestId,
  });
}

export function errorHandler(err, req, res, _next) {
  // Handle Multer upload errors gracefully
  if (err instanceof multer.MulterError) {
    return sendError(res, {
      statusCode: 400,
      code: 'UPLOAD_ERROR',
      message:
        err.code === 'LIMIT_FILE_SIZE'
          ? 'Uploaded file exceeds the maximum allowed size.'
          : err.message,
      requestId: req.requestId,
    });
  }

  // Handle CORS rejections gracefully
  if (err?.message === 'CORS origin rejected') {
    return sendError(res, {
      statusCode: 403,
      code: 'CORS_REJECTED',
      message: 'Cross-origin request from this origin is not allowed.',
      requestId: req.requestId,
    });
  }

  // Handle malformed JSON payloads gracefully
  if (err?.type === 'entity.parse.failed' || err instanceof SyntaxError) {
    return sendError(res, {
      statusCode: 400,
      code: 'INVALID_JSON',
      message: 'Request body contains malformed JSON.',
      requestId: req.requestId,
    });
  }

  // Handle PostgreSQL unique / foreign key violations without leaking SQL schema
  if (err?.code === '23505') {
    return sendError(res, {
      statusCode: 409,
      code: 'DUPLICATE_RESOURCE',
      message: 'A record with the same unique value already exists.',
      requestId: req.requestId,
    });
  }

  if (err instanceof AppError && err.isOperational) {
    return sendError(res, {
      statusCode: err.statusCode,
      code: err.code,
      message: err.message,
      details: err.details,
      requestId: req.requestId,
    });
  }

  // Unexpected internal failure: log full context internally, return generic safe error to client
  logger.error('unhandled_server_error', {
    requestId: req.requestId,
    path: req.originalUrl,
    method: req.method,
    error: err?.message,
    stack: err?.stack,
  });

  return sendError(res, {
    statusCode: 500,
    code: 'INTERNAL_SERVER_ERROR',
    message: 'An unexpected internal error occurred. Reference your request ID if contacting support.',
    requestId: req.requestId,
  });
}
