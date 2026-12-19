import { closeDatabase, initDatabase } from '../src/config/database.js';
import { logger } from '../src/config/logger.js';
import { runMigrations } from '../src/migrations/runner.js';
import { backupService } from '../src/services/BackupService.js';

try {
  await initDatabase();
  await runMigrations();
  const backup = await backupService.createBackup(null, { ip: 'cli' });
  logger.info('CLI backup completed', backup);
  await closeDatabase();
  process.exit(0);
} catch (err) {
  logger.error('CLI backup failed', { error: err.message });
  await closeDatabase();
  process.exit(1);
}
