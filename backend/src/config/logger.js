import { env } from './env.js';

const SENSITIVE_KEYS = new Set([
  'password',
  'passwordhash',
  'password_hash',
  'currentpassword',
  'newpassword',
  'token',
  'accesstoken',
  'refreshtoken',
  'refresh_token',
  'authorization',
  'cookie',
  'set-cookie',
  'secret',
  'encryptionkey',
  'apikey',
]);

function redactValue(value, depth = 0) {
  if (depth > 5 || value == null) return value;
  if (Array.isArray(value)) {
    return value.map((item) => redactValue(item, depth + 1));
  }
  if (typeof value === 'object') {
    const out = {};
    for (const [key, val] of Object.entries(value)) {
      const normalized = key.toLowerCase();
      if (SENSITIVE_KEYS.has(normalized)) {
        out[key] = '[REDACTED]';
      } else {
        out[key] = redactValue(val, depth + 1);
      }
    }
    return out;
  }
  return value;
}

function writeLog(level, message, meta = {}) {
  if (env.IS_TEST && level === 'info') return;
  const entry = {
    timestamp: new Date().toISOString(),
    level,
    service: 'gurukrupa-backend',
    message,
    ...redactValue(meta),
  };
  const line = JSON.stringify(entry);
  if (level === 'error') {
    console.error(line);
  } else if (level === 'warn') {
    console.warn(line);
  } else {
    console.log(line);
  }
}

export const logger = Object.freeze({
  info: (msg, meta) => writeLog('info', msg, meta),
  warn: (msg, meta) => writeLog('warn', msg, meta),
  error: (msg, meta) => writeLog('error', msg, meta),
  security: (msg, meta) => writeLog('warn', `[SECURITY] ${msg}`, meta),
});
