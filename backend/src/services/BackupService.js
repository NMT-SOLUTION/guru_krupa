import fs from 'node:fs/promises';
import path from 'node:path';
import { query, withTransaction } from '../config/database.js';
import { env } from '../config/env.js';
import { BadRequestError, NotFoundError } from '../helpers/AppError.js';
import { sha256 } from '../helpers/crypto.js';
import { backupRepository } from '../repositories/BackupRepository.js';
import { auditService } from './AuditService.js';

const BACKUP_TABLES = [
  'site_settings',
  'about_content',
  'contact_info',
  'services',
  'team_members',
  'gallery_items',
  'valued_clients',
  'enquiries',
];

export class BackupService {
  constructor(repo = backupRepository, audit = auditService) {
    this.repo = repo;
    this.audit = audit;
  }

  async list() {
    const rows = await this.repo.list();
    return rows.map((row) => ({
      id: row.id,
      fileName: row.file_name,
      checksumSha256: row.checksum_sha256,
      sizeBytes: Number(row.size_bytes),
      tablesIncluded: row.tables_included,
      status: row.status,
      createdAt: row.created_at,
    }));
  }

  async createBackup(actor = null, context = {}) {
    await fs.mkdir(env.BACKUP_DIR, { recursive: true });

    const snapshot = {
      version: 1,
      createdAt: new Date().toISOString(),
      tables: {},
    };

    for (const table of BACKUP_TABLES) {
      const { rows } = await query(`SELECT * FROM ${table} ORDER BY id ASC`);
      snapshot.tables[table] = rows;
    }

    const serialized = JSON.stringify(snapshot, null, 2);
    const checksum = sha256(serialized);
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const fileName = `gurukrupa-backup-${timestamp}.json`;
    const filePath = path.join(env.BACKUP_DIR, fileName);

    await fs.writeFile(filePath, serialized, { encoding: 'utf8', mode: 0o600 });

    const record = await this.repo.create({
      fileName,
      checksum,
      sizeBytes: Buffer.byteLength(serialized, 'utf8'),
      tablesIncluded: BACKUP_TABLES,
      createdBy: actor?.id ?? null,
    });

    await this.audit.log({
      actor,
      context,
      action: 'BACKUP_CREATED',
      resource: 'backup',
      resourceId: record.id,
      severity: 'info',
      metadata: { fileName, checksum, sizeBytes: record.size_bytes },
    });

    return {
      id: record.id,
      fileName: record.file_name,
      checksumSha256: record.checksum_sha256,
      sizeBytes: Number(record.size_bytes),
      tablesIncluded: record.tables_included,
      status: record.status,
      createdAt: record.created_at,
    };
  }

  async restoreBackup(id, actor, context = {}) {
    const record = await this.repo.findById(id);
    if (!record) throw new NotFoundError('Backup');

    const safeFileName = path.basename(record.file_name);
    const filePath = path.join(env.BACKUP_DIR, safeFileName);

    let raw;
    try {
      raw = await fs.readFile(filePath, 'utf8');
    } catch {
      throw new NotFoundError('Backup file on disk');
    }

    // Integrity verification against stored SHA-256 checksum
    const actualChecksum = sha256(raw);
    if (actualChecksum !== record.checksum_sha256) {
      await this.audit.log({
        actor,
        context,
        action: 'BACKUP_CHECKSUM_MISMATCH',
        resource: 'backup',
        resourceId: id,
        severity: 'critical',
      });
      throw new BadRequestError(
        'Backup checksum verification failed. File may be tampered or corrupted.'
      );
    }

    const parsed = JSON.parse(raw);
    if (!parsed?.tables) {
      throw new BadRequestError('Malformed backup archive.');
    }

    await withTransaction(async (tx) => {
      // Restore singleton settings tables
      if (parsed.tables.site_settings?.[0]) {
        const s = parsed.tables.site_settings[0];
        await tx.query(
          `UPDATE site_settings
           SET brand_name=$1, brand_sub=$2, full_name=$3, tagline=$4, motto=$5,
               logo_url=$6, hero_eyebrow=$7, hero_title_line1=$8, hero_title_line2=$9,
               hero_subtitle=$10, hero_image_url=$11, updated_at=NOW()
           WHERE id = 1`,
          [
            s.brand_name, s.brand_sub, s.full_name, s.tagline, s.motto,
            s.logo_url, s.hero_eyebrow, s.hero_title_line1, s.hero_title_line2,
            s.hero_subtitle, s.hero_image_url,
          ]
        );
      }

      if (parsed.tables.about_content?.[0]) {
        const a = parsed.tables.about_content[0];
        await tx.query(
          `UPDATE about_content
           SET eyebrow=$1, heading_line1=$2, heading_line2=$3, description=$4,
               mission=$5, vision=$6, promise=$7, image_url=$8, image_alt=$9, updated_at=NOW()
           WHERE id = 1`,
          [
            a.eyebrow, a.heading_line1, a.heading_line2, a.description,
            a.mission, a.vision, a.promise, a.image_url, a.image_alt,
          ]
        );
      }

      if (parsed.tables.contact_info?.[0]) {
        const c = parsed.tables.contact_info[0];
        await tx.query(
          `UPDATE contact_info
           SET phone=$1, email=$2, location=$3, address=$4, map_embed_url=$5,
               social_links=$6::jsonb, updated_at=NOW()
           WHERE id = 1`,
          [
            c.phone,
            c.email,
            c.location,
            c.address,
            c.map_embed_url,
            JSON.stringify(c.social_links || []),
          ]
        );
      }

      // Restore collections cleanly
      await tx.query('DELETE FROM services');
      for (const row of parsed.tables.services || []) {
        await tx.query(
          `INSERT INTO services (slug, title, description, icon, image_url, image_alt, image_position, sort_order, is_active)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
          [
            row.slug, row.title, row.description, row.icon, row.image_url,
            row.image_alt, row.image_position, row.sort_order, row.is_active,
          ]
        );
      }

      await tx.query('DELETE FROM team_members');
      for (const row of parsed.tables.team_members || []) {
        await tx.query(
          `INSERT INTO team_members (name, role, qualification, bio, photo_url, sort_order, is_active)
           VALUES ($1,$2,$3,$4,$5,$6,$7)`,
          [
            row.name, row.role, row.qualification, row.bio,
            row.photo_url, row.sort_order, row.is_active,
          ]
        );
      }

      await tx.query('DELETE FROM gallery_items');
      for (const row of parsed.tables.gallery_items || []) {
        await tx.query(
          `INSERT INTO gallery_items (title, alt_text, category, image_url, sort_order, is_active)
           VALUES ($1,$2,$3,$4,$5,$6)`,
          [
            row.title, row.alt_text, row.category,
            row.image_url, row.sort_order, row.is_active,
          ]
        );
      }

      await tx.query('DELETE FROM valued_clients');
      for (const row of parsed.tables.valued_clients || []) {
        await tx.query(
          `INSERT INTO valued_clients (name, preset_key, logo_url, website_url, sort_order, is_active)
           VALUES ($1,$2,$3,$4,$5,$6)`,
          [
            row.name, row.preset_key, row.logo_url,
            row.website_url, row.sort_order, row.is_active,
          ]
        );
      }
    });

    await this.repo.markRestored(id);
    await this.audit.log({
      actor,
      context,
      action: 'BACKUP_RESTORED',
      resource: 'backup',
      resourceId: id,
      severity: 'critical',
      metadata: { fileName: record.file_name },
    });

    return { restoredId: id, fileName: record.file_name };
  }
}

export const backupService = new BackupService();
