import { createApp } from './app.js';
import { closeDatabase, getDatabaseInfo, initDatabase } from './config/database.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { runMigrations } from './migrations/runner.js';
import { seedDatabase } from './migrations/seeder.js';

async function bootstrap() {
  await initDatabase();
  await runMigrations();
  await seedDatabase();

  const app = createApp();
  const server = app.listen(env.PORT, env.HOST, () => {
    logger.info('Gurukrupa Backend API listening', {
      host: env.HOST,
      port: env.PORT,
      env: env.NODE_ENV,
      database: getDatabaseInfo(),
    });
  });

  const shutdown = async (signal) => {
    logger.info('Graceful shutdown initiated', { signal });
    server.close(async () => {
      await closeDatabase();
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 10_000).unref();
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

bootstrap().catch((err) => {
  logger.error('Fatal server startup error', {
    error: err.message,
    stack: err.stack,
  });
  process.exit(1);
});
