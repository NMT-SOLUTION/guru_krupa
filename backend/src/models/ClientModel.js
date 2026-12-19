import { BaseModel } from './BaseModel.js';

export class ClientModel extends BaseModel {
  static toDTO(row) {
    if (!row) return null;
    return {
      id: row.id,
      name: row.name,
      presetKey: row.preset_key || '',
      logoUrl: row.logo_url || '',
      websiteUrl: row.website_url || '',
      sortOrder: Number(row.sort_order ?? 0),
      isActive: Boolean(row.is_active),
      createdAt: this.toIso(row.created_at),
      updatedAt: this.toIso(row.updated_at),
    };
  }
}
