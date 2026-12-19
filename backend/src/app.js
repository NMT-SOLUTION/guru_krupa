import compression from 'compression';
import cookieParser from 'cookie-parser';
import express from 'express';
import fs from 'node:fs';
import { env } from './config/env.js';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler.js';
import { globalApiLimiter } from './middlewares/rateLimiter.js';
import { requestContext } from './middlewares/requestContext.js';
import { sanitizeInput } from './middlewares/sanitizeInput.js';
import {
  createCorsMiddleware,
  createHelmetMiddleware,
  enforceHttpsInProd,
  extraSecurityHeaders,
} from './middlewares/securityHeaders.js';
import apiRouter from './routes/index.js';

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  if (env.TRUST_PROXY) {
    app.set('trust proxy', 1);
  }

  // Request ID & structured telemetry
  app.use(requestContext);

  // Transport & HTTP security headers
  app.use(enforceHttpsInProd);
  app.use(createHelmetMiddleware());
  app.use(extraSecurityHeaders);
  app.use(createCorsMiddleware());
  app.use(compression());

  // Safe body parsing with tight payload caps to deter DoS
  app.use(express.json({ limit: '512kb', strict: true }));
  app.use(express.urlencoded({ extended: false, limit: '256kb' }));
  app.use(cookieParser());

  // Input sanitization (XSS & prototype pollution defense)
  app.use(sanitizeInput);

  // Static uploaded media (served with nosniff & immutable cache)
  fs.mkdirSync(env.UPLOAD_DIR, { recursive: true });
  app.use(
    '/uploads',
    express.static(env.UPLOAD_DIR, {
      dotfiles: 'deny',
      index: false,
      maxAge: '7d',
      setHeaders(res) {
        res.setHeader('X-Content-Type-Options', 'nosniff');
        res.setHeader('Content-Disposition', 'inline');
      },
    })
  );

  // Global API rate limiting + versioned routes
  app.use('/api', globalApiLimiter);
  app.use('/api/v1', apiRouter);

  // Error handling (never leaks internals)
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
