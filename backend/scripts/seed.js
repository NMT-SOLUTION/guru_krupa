import { closeDb } from '../src/config/database.js';
import { runMigrations } from '../src/migrations/runner.js';
import { seedDatabase } from '../src/migrations/seeder.js';

try {
  await runMigrations();
  await seedDatabase();
  console.log('Database seeded successfully.');
} finally {
  await closeDb();
}
