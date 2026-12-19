import { BaseModel } from './BaseModel.js';

export class GalleryModel extends BaseModel {
  static toDTO(row) {
    if (!row) return null;
    return {
      id: row.id,
      title: row.title,
      altText: row.alt_text,
      category: row.category || 'General',
      imageUrl: row.image_url,
      sortOrder: Number(row.sort_order ?? 0),
      isActive: Boolean(row.is_active),
      createdAt: this.toIso(row.created_at),
      updatedAt: this.toIso(row.updated_at),
    };
  }
}
