import { BaseModel } from './BaseModel.js';

export class TeamMemberModel extends BaseModel {
  static toDTO(row) {
    if (!row) return null;
    return {
      id: row.id,
      name: row.name,
      role: row.role,
      qualification: row.qualification || '',
      bio: row.bio || '',
      photoUrl: row.photo_url || '',
      sortOrder: Number(row.sort_order ?? 0),
      isActive: Boolean(row.is_active),
      createdAt: this.toIso(row.created_at),
      updatedAt: this.toIso(row.updated_at),
    };
  }
}
