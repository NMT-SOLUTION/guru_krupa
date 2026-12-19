import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BACKEND_ROOT = path.resolve(__dirname, '..', '..');

dotenv.config({ path: path.join(BACKEND_ROOT, '.env') });

const nodeEnv = process.env.NODE_ENV || 'development';
const isProd = nodeEnv === 'production';

function readSecret(name, devFallback) {
  const val = process.env[name];
  if (val && val.length >= 32) return val;
  if (isProd) {
    throw new Error(
      `Security Error: Environment variable ${name} must be set (>= 32 chars) in production.`
    );
  }
  return devFallback;
}

const rawOrigins = (
  process.env.CORS_ORIGINS || 'http://localhost:5173,http://127.0.0.1:5173'
)
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

export const env = Object.freeze({
  BACKEND_ROOT,
  NODE_ENV: nodeEnv,
  IS_PROD: isProd,
  IS_TEST: nodeEnv === 'test',
  PORT: Number(process.env.PORT || 4000),
  HOST: process.env.HOST || '0.0.0.0',
  TRUST_PROXY: Number(process.env.TRUST_PROXY ?? 1),
  FORCE_HTTPS: process.env.FORCE_HTTPS === 'true',
  CORS_ORIGINS: rawOrigins,

  // PostgreSQL
  DATABASE_URL: process.env.DATABASE_URL || '',
  DB_DRIVER: process.env.DB_DRIVER || 'auto', // 'pg' | 'pglite' | 'auto'
  DB_SSL: process.env.DB_SSL === 'true',
  DB_SSL_REJECT_UNAUTHORIZED:
    process.env.DB_SSL_REJECT_UNAUTHORIZED !== 'false',
  DB_POOL_MAX: Number(process.env.DB_POOL_MAX || 10),
  DB_STATEMENT_TIMEOUT_MS: Number(process.env.DB_STATEMENT_TIMEOUT_MS || 10000),
  PGLITE_DATA_DIR: path.resolve(
    BACKEND_ROOT,
    process.env.PGLITE_DATA_DIR || './data/pgdata'
  ),

  // Auth & encryption
  JWT_ACCESS_SECRET: readSecret(
    'JWT_ACCESS_SECRET',
    'dev-only-gurukrupa-access-secret-key-change-before-production-001'
  ),
  JWT_REFRESH_SECRET: readSecret(
    'JWT_REFRESH_SECRET',
    'dev-only-gurukrupa-refresh-secret-key-change-before-production-002'
  ),
  JWT_ACCESS_TTL: process.env.JWT_ACCESS_TTL || '15m',
  JWT_REFRESH_TTL_DAYS: Number(process.env.JWT_REFRESH_TTL_DAYS || 7),
  DATA_ENCRYPTION_KEY: readSecret(
    'DATA_ENCRYPTION_KEY',
    '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef'
  ),

  // Seed admin
  SEED_ADMIN_EMAIL: process.env.SEED_ADMIN_EMAIL || 'admin@gurukrupaglobal.in',
  SEED_ADMIN_PASSWORD:
    process.env.SEED_ADMIN_PASSWORD || 'Gurukrupa@Admin2026!',
  SEED_ADMIN_NAME: process.env.SEED_ADMIN_NAME || 'Mr. Rahul Sharma',

  // Anti-abuse & security limits
  AUTH_MAX_FAILED_ATTEMPTS: Number(process.env.AUTH_MAX_FAILED_ATTEMPTS || 5),
  AUTH_LOCKOUT_MINUTES: Number(process.env.AUTH_LOCKOUT_MINUTES || 15),
  RATE_LIMIT_WINDOW_MS: Number(process.env.RATE_LIMIT_WINDOW_MS || 15 * 60 * 1000),
  RATE_LIMIT_MAX: Number(process.env.RATE_LIMIT_MAX || 300),
  AUTH_RATE_LIMIT_MAX: Number(process.env.AUTH_RATE_LIMIT_MAX || 15),
  ENQUIRY_RATE_LIMIT_MAX: Number(process.env.ENQUIRY_RATE_LIMIT_MAX || 10),
  UPLOAD_MAX_MB: Number(process.env.UPLOAD_MAX_MB || 15),
  UPLOAD_MAX_DIMENSION: Number(process.env.UPLOAD_MAX_DIMENSION || 1920),
  ENQUIRY_RETENTION_DAYS: Number(process.env.ENQUIRY_RETENTION_DAYS || 365),

  // Storage paths
  BACKUP_DIR: path.resolve(BACKEND_ROOT, process.env.BACKUP_DIR || './backups'),
  UPLOAD_DIR: path.resolve(BACKEND_ROOT, process.env.UPLOAD_DIR || './uploads'),
});
