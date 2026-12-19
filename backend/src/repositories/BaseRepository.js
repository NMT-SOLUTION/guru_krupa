import { query, withTransaction } from '../config/database.js';
import { BadRequestError } from '../helpers/AppError.js';

export class BaseRepository {
  constructor({
    tableName,
    allowedColumns,
    defaultOrder = 'sort_order ASC, id ASC',
  }) {
    if (!/^[a-z_]+$/.test(tableName)) {
      throw new Error(`Unsafe table name: ${tableName}`);
    }
    this.tableName = tableName;
    this.allowedColumns = new Set(allowedColumns);
    this.defaultOrder = defaultOrder;
  }

  assertAllowedData(data) {
    const entries = Object.entries(data).filter(
      ([key, val]) => this.allowedColumns.has(key) && val !== undefined
    );
    if (entries.length === 0) {
      throw new BadRequestError('No valid fields provided for update.');
    }
    return entries;
  }

  async findAll({ activeOnly = false } = {}) {
    const whereClause = activeOnly ? 'WHERE is_active = TRUE' : '';
    const { rows } = await query(
      `SELECT * FROM ${this.tableName} ${whereClause} ORDER BY ${this.defaultOrder}`
    );
    return rows;
  }

  async findById(id) {
    const { rows } = await query(
      `SELECT * FROM ${this.tableName} WHERE id = $1`,
      [id]
    );
    return rows[0] || null;
  }

  async count({ activeOnly = false } = {}) {
    const whereClause = activeOnly ? 'WHERE is_active = TRUE' : '';
    const { rows } = await query(
      `SELECT COUNT(*)::int AS count FROM ${this.tableName} ${whereClause}`
    );
    return rows[0]?.count ?? 0;
  }

  async create(data) {
    const entries = this.assertAllowedData(data);
    const cols = entries.map(([col]) => col).join(', ');
    const placeholders = entries.map((_, idx) => `$${idx + 1}`).join(', ');
    const values = entries.map(([, val]) => val);

    const { rows } = await query(
      `INSERT INTO ${this.tableName} (${cols}) VALUES (${placeholders}) RETURNING *`,
      values
    );
    return rows[0];
  }

  async updateById(id, data) {
    const entries = this.assertAllowedData(data);
    const sets = entries.map(([col], idx) => `${col} = $${idx + 1}`);
    sets.push('updated_at = NOW()');
    const values = entries.map(([, val]) => val);
    values.push(id);

    const { rows } = await query(
      `UPDATE ${this.tableName} SET ${sets.join(', ')} WHERE id = $${values.length} RETURNING *`,
      values
    );
    return rows[0] || null;
  }

  async deleteById(id) {
    const { rows } = await query(
      `DELETE FROM ${this.tableName} WHERE id = $1 RETURNING *`,
      [id]
    );
    return rows[0] || null;
  }

  async reorder(orderedIds) {
    return withTransaction(async (tx) => {
      for (let i = 0; i < orderedIds.length; i += 1) {
        await tx.query(
          `UPDATE ${this.tableName} SET sort_order = $1, updated_at = NOW() WHERE id = $2`,
          [i + 1, orderedIds[i]]
        );
      }
      const { rows } = await tx.query(
        `SELECT * FROM ${this.tableName} ORDER BY ${this.defaultOrder}`
      );
      return rows;
    });
  }
}
