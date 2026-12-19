import cors from 'cors';
import helmet from 'helmet';
import { env } from '../config/env.js';

export function createHelmetMiddleware() {
  return helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:', 'https:'],
        connectSrc: ["'self'"],
        fontSrc: ["'self'", 'https:', 'data:'],
        frameSrc: ["'self'", 'https://maps.google.com', 'https://www.google.com'],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
      },
    },
    hsts: env.IS_PROD
      ? { maxAge: 31536000, includeSubDomains: true, preload: true }
      : false,
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    xPoweredBy: false,
  });
}

export function extraSecurityHeaders(_req, res, next) {
  res.setHeader(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), payment=()'
  );
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');
  next();
}

export function createCorsMiddleware() {
  const allowedOrigins = new Set(env.CORS_ORIGINS);

  return cors({
    origin(origin, callback) {
      // Allow same-origin / server-to-server / curl without Origin header
      if (!origin) return callback(null, true);
      if (allowedOrigins.has(origin)) return callback(null, true);
      // Allow sandbox preview hosts in non-production environments
      if (!env.IS_PROD && /^https:\/\/[a-z0-9-]+\.e2b\.app$/i.test(origin)) {
        return callback(null, true);
      }
      return callback(new Error('CORS origin rejected'), false);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-Id'],
    maxAge: 600,
  });
}

// Enforce HTTPS behind reverse proxies in production
export function enforceHttpsInProd(req, res, next) {
  if (!env.IS_PROD || !env.FORCE_HTTPS) return next();
  const proto = req.get('x-forwarded-proto') || req.protocol;
  if (proto !== 'https') {
    return res.status(403).json({
      success: false,
      error: {
        code: 'HTTPS_REQUIRED',
        message: 'HTTPS is required for all production API traffic.',
      },
    });
  }
  return next();
}
