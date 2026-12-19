import { query } from '../config/database.js';
import { BaseRepository } from './BaseRepository.js';

export class ServiceRepository extends BaseRepository {
  constructor() {
    super({
      tableName: 'services',
      allowedColumns: [
        'slug',
        'title',
        'description',
        'icon',
        'image_url',
        'image_alt',
        'image_position',
        'sort_order',
        'is_active',
      ],
    });
  }

  async findBySlug(slug) {
    const { rows } = await query('SELECT * FROM services WHERE slug = $1', [
      slug,
    ]);
    return rows[0] || null;
  }
}

export const serviceRepository = new ServiceRepository();
