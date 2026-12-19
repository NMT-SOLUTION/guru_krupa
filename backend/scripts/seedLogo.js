import { closeDatabase, initDatabase } from '../src/config/database.js';
import { logger } from '../src/config/logger.js';
import { seedHeaderLogo } from '../src/migrations/headerLogoSeeder.js';
import { runMigrations } from '../src/migrations/runner.js';

try {
  await initDatabase();
  await runMigrations();
  const result = await seedHeaderLogo({ force: true });
  console.log('Header logo seeded successfully:', JSON.stringify(result));
  await closeDatabase();
  process.exit(0);
} catch (err) {
  logger.error('Header logo seed failed', { error: err.message });
  console.error(err);
  await closeDatabase();
  process.exit(1);
}
