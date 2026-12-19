import { BaseModel } from './BaseModel.js';

export class ServiceModel extends BaseModel {
  static toDTO(row) {
    if (!row) return null;
    return {
      id: row.id,
      slug: row.slug,
      title: row.title,
      description: row.description || '',
      icon: row.icon || 'truck',
      imageUrl: row.image_url || '',
      imageAlt: row.image_alt || row.title,
      imagePosition: row.image_position || 'center center',
      sortOrder: Number(row.sort_order ?? 0),
      isActive: Boolean(row.is_active),
      createdAt: this.toIso(row.created_at),
      updatedAt: this.toIso(row.updated_at),
    };
  }
}
