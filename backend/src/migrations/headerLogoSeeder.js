import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { query } from '../config/database.js';
import { env } from '../config/env.js';
import { logger } from '../config/logger.js';
import { sha256 } from '../helpers/crypto.js';
import { detectImageSignature } from '../helpers/fileUpload.js';
import { auditLogRepository } from '../repositories/AuditLogRepository.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SOURCE_LOGO_PATH = path.resolve(
  __dirname,
  '..',
  '..',
  'assets',
  'gurukrupa-header-logo.png'
);

export const SEEDED_HEADER_LOGO_FILE = 'gurukrupa-header-logo.png';
export const SEEDED_HEADER_LOGO_URL = `/uploads/branding/${SEEDED_HEADER_LOGO_FILE}`;

export async function seedHeaderLogo({ force = false } = {}) {
  const buffer = await fs.readFile(SOURCE_LOGO_PATH);
  const signature = detectImageSignature(buffer);
  if (!signature || signature.mime !== 'image/png') {
    throw new Error(
      'Header logo asset failed PNG signature verification.'
    );
  }

  const checksum = sha256(buffer);
  const targetDir = path.join(env.UPLOAD_DIR, 'branding');
  await fs.mkdir(targetDir, { recursive: true });

  const targetPath = path.join(targetDir, SEEDED_HEADER_LOGO_FILE);
  await fs.writeFile(targetPath, buffer, { mode: 0o644 });

  // Ensure site_settings row exists before updating logo_url
  const existing = await query(
    'SELECT id, logo_url FROM site_settings WHERE id = 1'
  );
  if (existing.rows.length === 0) {
    await query(
      `INSERT INTO site_settings (
        id, brand_name, brand_sub, full_name, tagline, motto, logo_url,
        hero_eyebrow, hero_title_line1, hero_title_line2, hero_subtitle, hero_image_url
      ) VALUES (
        1, 'GURUKRUPA', 'GLOBAL TRADING', 'Gurukrupa Global Trading',
        'Connecting Markets... Creating Opportunities...',
        'Quality. Reliability. Excellence.', $1,
        'Logistics • Trading • Travels',
        'Connecting Markets.',
        'Creating Opportunities.',
        'One company, multiple services. Unlimited opportunities.',
        ''
      )`,
      [SEEDED_HEADER_LOGO_URL]
    );
  } else if (force || !existing.rows[0].logo_url) {
    await query(
      `UPDATE site_settings
       SET logo_url = $1, updated_at = NOW()
       WHERE id = 1`,
      [SEEDED_HEADER_LOGO_URL]
    );
  }

  await auditLogRepository.record({
    actorEmail: 'system-seeder',
    actorRole: 'system',
    action: 'HEADER_LOGO_SEEDED',
    resource: 'site_settings',
    resourceId: '1',
    severity: 'info',
    metadata: {
      logoUrl: SEEDED_HEADER_LOGO_URL,
      sizeBytes: buffer.length,
      checksumSha256: checksum,
      force,
    },
  });

  logger.info('Seeded header logo asset', {
    logoUrl: SEEDED_HEADER_LOGO_URL,
    sizeBytes: buffer.length,
    checksumSha256: checksum,
    force,
  });

  return {
    logoUrl: SEEDED_HEADER_LOGO_URL,
    filePath: targetPath,
    sizeBytes: buffer.length,
    checksumSha256: checksum,
  };
}
