import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSql, query } from '../config/database.js';
import { logger } from '../config/logger.js';
import { sha256 } from '../helpers/crypto.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export async function runMigrations() {
  await execSql(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL UNIQUE,
      checksum VARCHAR(128) NOT NULL,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  const files = (await fs.readdir(__dirname))
    .filter((f) => f.endsWith('.sql'))
    .sort();

  const { rows: appliedRows } = await query(
    'SELECT name, checksum FROM schema_migrations'
  );
  const applied = new Map(appliedRows.map((r) => [r.name, r.checksum]));

  const newlyApplied = [];
  for (const file of files) {
    const sql = await fs.readFile(path.join(__dirname, file), 'utf8');
    const checksum = sha256(sql);

    if (applied.has(file)) {
      if (applied.get(file) !== checksum) {
        logger.warn('Migration checksum changed since initial apply', { file });
      }
      continue;
    }

    await execSql(sql);
    await query(
      'INSERT INTO schema_migrations (name, checksum) VALUES ($1, $2)',
      [file, checksum]
    );
    newlyApplied.push(file);
    logger.info('Applied migration', { file });
  }

  return newlyApplied;
}
