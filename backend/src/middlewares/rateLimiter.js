import { env } from '../config/env.js';
import { TooManyRequestsError } from '../helpers/AppError.js';
import { auditService } from '../services/AuditService.js';

const stores = new Map();

export function resetRateLimiters() {
  for (const store of stores.values()) {
    store.clear();
  }
}

export function createRateLimiter({
  name,
  windowMs,
  max,
  keyGenerator = (req) => req.context?.ip || req.ip || 'unknown',
  message = 'Too many requests. Please slow down and try again shortly.',
}) {
  const store = new Map();
  stores.set(name, store);

  // Periodic stale entry cleanup to prevent memory growth
  const cleanupTimer = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of store.entries()) {
      if (entry.resetAt <= now) store.delete(key);
    }
  }, Math.max(windowMs, 60_000));
  cleanupTimer.unref?.();

  return (req, res, next) => {
    const key = `${name}:${keyGenerator(req)}`;
    const now = Date.now();
    let entry = store.get(key);

    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + windowMs };
      store.set(key, entry);
    }

    entry.count += 1;
    const remaining = Math.max(0, max - entry.count);
    const resetSeconds = Math.ceil((entry.resetAt - now) / 1000);

    res.setHeader('RateLimit-Limit', String(max));
    res.setHeader('RateLimit-Remaining', String(remaining));
    res.setHeader('RateLimit-Reset', String(resetSeconds));

    if (entry.count > max) {
      res.setHeader('Retry-After', String(resetSeconds));
      auditService.log({
        actor: req.user || null,
        context: req.context,
        action: 'RATE_LIMIT_EXCEEDED',
        resource: name,
        severity: 'warning',
        metadata: { count: entry.count, max, path: req.originalUrl },
      });
      return next(new TooManyRequestsError(message));
    }

    return next();
  };
}

export const globalApiLimiter = createRateLimiter({
  name: 'global_api',
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  max: env.RATE_LIMIT_MAX,
});

export const authLoginLimiter = createRateLimiter({
  name: 'auth_login',
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  max: env.AUTH_RATE_LIMIT_MAX,
  keyGenerator: (req) =>
    `${req.context?.ip || 'unknown'}:${String(req.body?.email || '').toLowerCase()}`,
  message: 'Too many login attempts. Please wait before trying again.',
});

export const publicEnquiryLimiter = createRateLimiter({
  name: 'public_enquiry',
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  max: env.ENQUIRY_RATE_LIMIT_MAX,
  message: 'Too many enquiry submissions from this address. Please try again later.',
});

export const uploadLimiter = createRateLimiter({
  name: 'media_upload',
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  max: 40,
  message: 'Upload rate limit reached. Please wait a few minutes.',
});
