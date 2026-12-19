import { BaseRepository } from './BaseRepository.js';

export class GalleryRepository extends BaseRepository {
  constructor() {
    super({
      tableName: 'gallery_items',
      allowedColumns: [
        'title',
        'alt_text',
        'category',
        'image_url',
        'sort_order',
        'is_active',
      ],
    });
  }
}

export const galleryRepository = new GalleryRepository();
