import { closeDb } from '../src/config/database.js';
import { runMigrations } from '../src/migrations/runner.js';

try {
  const applied = await runMigrations();
  console.log(
    applied.length
      ? `Applied migrations: ${applied.join(', ')}`
      : 'Database schema is already up to date.'
  );
} finally {
  await closeDb();
}
