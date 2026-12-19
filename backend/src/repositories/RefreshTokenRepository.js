import { query } from '../config/database.js';

export class RefreshTokenRepository {
  async create({ userId, tokenHash, familyId, userAgent, ipAddress, expiresAt }) {
    const { rows } = await query(
      `INSERT INTO refresh_tokens (user_id, token_hash, family_id, user_agent, ip_address, expires_at)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [userId, tokenHash, familyId, userAgent || '', ipAddress || '', expiresAt]
    );
    return rows[0];
  }

  async findByHash(tokenHash) {
    const { rows } = await query(
      'SELECT * FROM refresh_tokens WHERE token_hash = $1',
      [tokenHash]
    );
    return rows[0] || null;
  }

  async revokeByHash(tokenHash, replacedByHash = null) {
    await query(
      `UPDATE refresh_tokens
       SET revoked_at = NOW(), replaced_by_hash = COALESCE($2, replaced_by_hash)
       WHERE token_hash = $1`,
      [tokenHash, replacedByHash]
    );
  }

  async revokeFamily(familyId) {
    await query(
      `UPDATE refresh_tokens
       SET revoked_at = COALESCE(revoked_at, NOW())
       WHERE family_id = $1`,
      [familyId]
    );
  }

  async revokeAllForUser(userId) {
    await query(
      `UPDATE refresh_tokens
       SET revoked_at = COALESCE(revoked_at, NOW())
       WHERE user_id = $1`,
      [userId]
    );
  }

  async pruneExpired() {
    await query('DELETE FROM refresh_tokens WHERE expires_at < NOW()');
  }
}

export const refreshTokenRepository = new RefreshTokenRepository();
