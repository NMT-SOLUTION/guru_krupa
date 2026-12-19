import { ConflictError } from '../helpers/AppError.js';
import { ServiceModel } from '../models/ServiceModel.js';
import { serviceRepository } from '../repositories/ServiceRepository.js';
import { BaseCrudService } from './BaseCrudService.js';

function slugify(input) {
  return String(input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export class ServiceCatalogService extends BaseCrudService {
  constructor() {
    super({
      repository: serviceRepository,
      model: ServiceModel,
      resourceName: 'service',
      toDbCreate: async (payload) => {
        const slug = slugify(payload.slug || payload.title);
        const existing = await serviceRepository.findBySlug(slug);
        if (existing) {
          throw new ConflictError(`Service slug "${slug}" already exists.`);
        }
        return {
          slug,
          title: payload.title,
          description: payload.description,
          icon: payload.icon || 'truck',
          image_url: payload.imageUrl ?? '',
          image_alt: payload.imageAlt ?? payload.title,
          image_position: payload.imagePosition ?? 'center center',
          sort_order: payload.sortOrder,
          is_active: payload.isActive ?? true,
        };
      },
      toDbUpdate: async (payload, existing) => {
        const data = {};
        if (payload.title !== undefined) data.title = payload.title;
        if (payload.slug !== undefined) {
          const nextSlug = slugify(payload.slug);
          if (nextSlug !== existing.slug) {
            const collision = await serviceRepository.findBySlug(nextSlug);
            if (collision) {
              throw new ConflictError(`Service slug "${nextSlug}" already exists.`);
            }
            data.slug = nextSlug;
          }
        }
        if (payload.description !== undefined) data.description = payload.description;
        if (payload.icon !== undefined) data.icon = payload.icon;
        if (payload.imageUrl !== undefined) data.image_url = payload.imageUrl;
        if (payload.imageAlt !== undefined) data.image_alt = payload.imageAlt;
        if (payload.imagePosition !== undefined) {
          data.image_position = payload.imagePosition;
        }
        if (payload.sortOrder !== undefined) data.sort_order = payload.sortOrder;
        if (payload.isActive !== undefined) data.is_active = payload.isActive;
        return data;
      },
    });
  }
}

export const serviceCatalogService = new ServiceCatalogService();
