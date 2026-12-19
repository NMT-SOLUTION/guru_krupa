import { query } from '../config/database.js';

export class BackupRepository {
  async list() {
    const { rows } = await query(
      'SELECT * FROM backup_records ORDER BY created_at DESC, id DESC LIMIT 50'
    );
    return rows;
  }

  async findById(id) {
    const { rows } = await query('SELECT * FROM backup_records WHERE id = $1', [
      id,
    ]);
    return rows[0] || null;
  }

  async create({ fileName, checksum, sizeBytes, tablesIncluded, createdBy }) {
    const { rows } = await query(
      `INSERT INTO backup_records (
        file_name, checksum_sha256, size_bytes, tables_included, status, created_by
      ) VALUES ($1, $2, $3, $4::jsonb, 'completed', $5)
      RETURNING *`,
      [
        fileName,
        checksum,
        sizeBytes,
        JSON.stringify(tablesIncluded),
        createdBy || null,
      ]
    );
    return rows[0];
  }

  async markRestored(id) {
    const { rows } = await query(
      `UPDATE backup_records SET status = 'restored' WHERE id = $1 RETURNING *`,
      [id]
    );
    return rows[0] || null;
  }
}

export const backupRepository = new BackupRepository();
