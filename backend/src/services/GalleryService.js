import { GALLERY_MAX_PHOTOS } from '../config/security.js';
import { BadRequestError } from '../helpers/AppError.js';
import { GalleryModel } from '../models/GalleryModel.js';
import { galleryRepository } from '../repositories/GalleryRepository.js';
import { BaseCrudService } from './BaseCrudService.js';

export class GalleryService extends BaseCrudService {
  constructor() {
    super({
      repository: galleryRepository,
      model: GalleryModel,
      resourceName: 'gallery_item',
      toDbCreate: async (payload) => {
        const count = await galleryRepository.count();
        if (count >= GALLERY_MAX_PHOTOS) {
          throw new BadRequestError(
            `Gallery limit reached (${GALLERY_MAX_PHOTOS} photos maximum per proposal). Delete an existing photo before uploading a new one.`
          );
        }
        return {
          title: payload.title,
          alt_text: payload.altText || payload.title,
          category: payload.category || 'Operations',
          image_url: payload.imageUrl,
          sort_order: payload.sortOrder,
          is_active: payload.isActive ?? true,
        };
      },
      toDbUpdate: (payload) => {
        const data = {};
        if (payload.title !== undefined) data.title = payload.title;
        if (payload.altText !== undefined) data.alt_text = payload.altText;
        if (payload.category !== undefined) data.category = payload.category;
        if (payload.imageUrl !== undefined) data.image_url = payload.imageUrl;
        if (payload.sortOrder !== undefined) data.sort_order = payload.sortOrder;
        if (payload.isActive !== undefined) data.is_active = payload.isActive;
        return data;
      },
    });
  }
}

export const galleryService = new GalleryService();
