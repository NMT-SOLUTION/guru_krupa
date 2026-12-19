import crypto from 'node:crypto';
import { logger } from '../config/logger.js';

export function requestContext(req, res, next) {
  const incomingId = req.get('x-request-id');
  const requestId =
    incomingId && /^[a-zA-Z0-9_-]{8,64}$/.test(incomingId)
      ? incomingId
      : crypto.randomUUID();

  const forwarded = req.get('x-forwarded-for');
  const ip = forwarded
    ? forwarded.split(',')[0].trim()
    : req.ip || req.socket?.remoteAddress || 'unknown';

  req.requestId = requestId;
  res.locals.requestId = requestId;
  req.context = {
    requestId,
    ip,
    userAgent: req.get('user-agent') || '',
  };

  res.setHeader('X-Request-Id', requestId);

  const startedAt = process.hrtime.bigint();
  res.on('finish', () => {
    const durationMs = Number(process.hrtime.bigint() - startedAt) / 1e6;
    const level =
      res.statusCode >= 500
        ? 'error'
        : res.statusCode >= 400
          ? 'warn'
          : 'info';

    logger[level]('http_request', {
      requestId,
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      durationMs: Math.round(durationMs * 100) / 100,
      ip,
      userId: req.user?.id ?? null,
    });
  });

  next();
}
