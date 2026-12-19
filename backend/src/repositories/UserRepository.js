import { query } from '../config/database.js';
import { BaseRepository } from './BaseRepository.js';

export class UserRepository extends BaseRepository {
  constructor() {
    super({
      tableName: 'users',
      allowedColumns: [
        'full_name',
        'email',
        'password_hash',
        'role',
        'is_active',
        'failed_login_attempts',
        'locked_until',
        'last_login_at',
        'password_changed_at',
      ],
      defaultOrder: 'id ASC',
    });
  }

  async findByEmail(email) {
    const { rows } = await query(
      'SELECT * FROM users WHERE LOWER(email) = LOWER($1)',
      [email]
    );
    return rows[0] || null;
  }

  async recordFailedLogin(userId, attempts, lockedUntil) {
    const { rows } = await query(
      `UPDATE users
       SET failed_login_attempts = $1,
           locked_until = $2,
           updated_at = NOW()
       WHERE id = $3
       RETURNING *`,
      [attempts, lockedUntil, userId]
    );
    return rows[0] || null;
  }

  async recordSuccessfulLogin(userId) {
    const { rows } = await query(
      `UPDATE users
       SET failed_login_attempts = 0,
           locked_until = NULL,
           last_login_at = NOW(),
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [userId]
    );
    return rows[0] || null;
  }

  async countLockedAccounts() {
    const { rows } = await query(
      'SELECT COUNT(*)::int AS count FROM users WHERE locked_until IS NOT NULL AND locked_until > NOW()'
    );
    return rows[0]?.count ?? 0;
  }
}

export const userRepository = new UserRepository();
