import fs from 'node:fs';
import pg from 'pg';
import { env } from './env.js';
import { logger } from './logger.js';

const { Pool } = pg;

let adapter = null;

function shouldUsePgPool() {
  if (env.DB_DRIVER === 'pg') return true;
  if (env.DB_DRIVER === 'pglite') return false;
  return Boolean(env.DATABASE_URL);
}

async function createPgAdapter() {
  const pool = new Pool({
    connectionString: env.DATABASE_URL,
    max: env.DB_POOL_MAX,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
    statement_timeout: env.DB_STATEMENT_TIMEOUT_MS,
    ssl: env.DB_SSL
      ? { rejectUnauthorized: env.DB_SSL_REJECT_UNAUTHORIZED }
      : undefined,
  });

  pool.on('error', (err) => {
    logger.error('Unexpected PostgreSQL pool error', { error: err.message });
  });

  await pool.query('SELECT 1');
  logger.info('Connected to PostgreSQL via pg.Pool');

  return {
    driver: 'pg',
    async query(sql, params = []) {
      const result = await pool.query(sql, params);
      return { rows: result.rows, rowCount: result.rowCount };
    },
    async exec(sql) {
      await pool.query(sql);
    },
    async transaction(fn) {
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        const tx = {
          query: async (sql, params = []) => {
            const res = await client.query(sql, params);
            return { rows: res.rows, rowCount: res.rowCount };
          },
        };
        const value = await fn(tx);
        await client.query('COMMIT');
        return value;
      } catch (error) {
        await client.query('ROLLBACK');
        throw error;
      } finally {
        client.release();
      }
    },
    async close() {
      await pool.end();
    },
  };
}

async function createPgliteAdapter() {
  const { PGlite } = await import('@electric-sql/pglite');
  const dataDir = env.IS_TEST ? undefined : env.PGLITE_DATA_DIR;
  if (dataDir) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  const db = dataDir ? new PGlite(dataDir) : new PGlite();
  await db.waitReady;

  logger.info('Connected to PostgreSQL via PGlite engine', {
    storage: dataDir || 'in-memory',
  });

  return {
    driver: 'pglite',
    async query(sql, params = []) {
      const result = await db.query(sql, params);
      return {
        rows: result.rows,
        rowCount: result.affectedRows ?? result.rows.length,
      };
    },
    async exec(sql) {
      await db.exec(sql);
    },
    async transaction(fn) {
      return db.transaction(async (tx) => {
        const wrapper = {
          query: async (sql, params = []) => {
            const res = await tx.query(sql, params);
            return {
              rows: res.rows,
              rowCount: res.affectedRows ?? res.rows.length,
            };
          },
        };
        return fn(wrapper);
      });
    },
    async close() {
      await db.close();
    },
  };
}

export async function getDb() {
  if (!adapter) {
    adapter = shouldUsePgPool()
      ? await createPgAdapter()
      : await createPgliteAdapter();
  }
  return adapter;
}

export async function query(sql, params = []) {
  const db = await getDb();
  return db.query(sql, params);
}

export async function execSql(sql) {
  const db = await getDb();
  return db.exec(sql);
}

export async function withTransaction(fn) {
  const db = await getDb();
  return db.transaction(fn);
}

export async function closeDb() {
  if (adapter) {
    await adapter.close();
    adapter = null;
  }
}

export const initDatabase = getDb;
export const closeDatabase = closeDb;

export async function checkDatabaseHealth() {
  try {
    await query('SELECT 1');
    return true;
  } catch {
    return false;
  }
}

export function getDatabaseInfo() {
  return {
    engine: adapter?.driver || (shouldUsePgPool() ? 'pg' : 'pglite'),
    ssl: shouldUsePgPool() && env.DB_SSL,
  };
}
