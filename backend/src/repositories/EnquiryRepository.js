import { query } from '../config/database.js';
import { BaseRepository } from './BaseRepository.js';

export class EnquiryRepository extends BaseRepository {
  constructor() {
    super({
      tableName: 'enquiries',
      allowedColumns: [
        'full_name',
        'phone_encrypted',
        'phone_hash',
        'email_encrypted',
        'email_hash',
        'service_name',
        'message_encrypted',
        'status',
        'internal_notes',
        'consent_given',
        'consent_at',
        'retention_until',
        'is_anonymized',
        'source_ip',
      ],
      defaultOrder: 'created_at DESC, id DESC',
    });
  }

  async findFiltered({ status, search, limit, offset }) {
    const conditions = [];
    const params = [];

    if (status && status !== 'all') {
      params.push(status);
      conditions.push(`status = $${params.length}`);
    }
    if (search) {
      params.push(`%${search}%`);
      conditions.push(
        `(full_name ILIKE $${params.length} OR service_name ILIKE $${params.length})`
      );
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const countRes = await query(
      `SELECT COUNT(*)::int AS total FROM enquiries ${where}`,
      params
    );

    const listParams = [...params, limit, offset];
    const { rows } = await query(
      `SELECT * FROM enquiries ${where}
       ORDER BY created_at DESC, id DESC
       LIMIT $${listParams.length - 1} OFFSET $${listParams.length}`,
      listParams
    );

    return { rows, total: countRes.rows[0]?.total ?? 0 };
  }

  async countByStatus() {
    const { rows } = await query(
      `SELECT status, COUNT(*)::int AS count FROM enquiries GROUP BY status`
    );
    const counts = { new: 0, in_progress: 0, replied: 0, archived: 0 };
    for (const row of rows) {
      counts[row.status] = row.count;
    }
    return counts;
  }

  async findBySubjectHashes({ emailHash, phoneHash }) {
    const conditions = [];
    const params = [];
    if (emailHash) {
      params.push(emailHash);
      conditions.push(`email_hash = $${params.length}`);
    }
    if (phoneHash) {
      params.push(phoneHash);
      conditions.push(`phone_hash = $${params.length}`);
    }
    if (conditions.length === 0) return [];

    const { rows } = await query(
      `SELECT * FROM enquiries WHERE ${conditions.join(' OR ')} ORDER BY created_at DESC`,
      params
    );
    return rows;
  }

  async anonymizeBySubjectHashes({ emailHash, phoneHash }) {
    const conditions = [];
    const params = [];
    if (emailHash) {
      params.push(emailHash);
      conditions.push(`email_hash = $${params.length}`);
    }
    if (phoneHash) {
      params.push(phoneHash);
      conditions.push(`phone_hash = $${params.length}`);
    }
    if (conditions.length === 0) return 0;

    const { rowCount } = await query(
      `UPDATE enquiries
       SET full_name = 'Anonymized Subject',
           phone_encrypted = '',
           phone_hash = '',
           email_encrypted = '',
           email_hash = '',
           message_encrypted = '[REDACTED PER PRIVACY REQUEST]',
           internal_notes = '',
           source_ip = '',
           is_anonymized = TRUE,
           updated_at = NOW()
       WHERE (${conditions.join(' OR ')}) AND is_anonymized = FALSE`,
      params
    );
    return rowCount;
  }

  async purgeExpiredRetention() {
    const { rowCount } = await query(
      `UPDATE enquiries
       SET full_name = 'Expired Record',
           phone_encrypted = '',
           phone_hash = '',
           email_encrypted = '',
           email_hash = '',
           message_encrypted = '[RETENTION EXPIRED]',
           source_ip = '',
           is_anonymized = TRUE,
           updated_at = NOW()
       WHERE retention_until < NOW() AND is_anonymized = FALSE`
    );
    return rowCount;
  }
}

export const enquiryRepository = new EnquiryRepository();
