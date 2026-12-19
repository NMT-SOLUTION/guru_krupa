import { ClientModel } from '../models/ClientModel.js';
import { clientRepository } from '../repositories/ClientRepository.js';
import { BaseCrudService } from './BaseCrudService.js';

export class ClientService extends BaseCrudService {
  constructor() {
    super({
      repository: clientRepository,
      model: ClientModel,
      resourceName: 'client',
      toDbCreate: (payload) => ({
        name: payload.name,
        preset_key: payload.presetKey ?? '',
        logo_url: payload.logoUrl ?? '',
        website_url: payload.websiteUrl ?? '',
        sort_order: payload.sortOrder,
        is_active: payload.isActive ?? true,
      }),
      toDbUpdate: (payload) => {
        const data = {};
        if (payload.name !== undefined) data.name = payload.name;
        if (payload.presetKey !== undefined) data.preset_key = payload.presetKey;
        if (payload.logoUrl !== undefined) data.logo_url = payload.logoUrl;
        if (payload.websiteUrl !== undefined) data.website_url = payload.websiteUrl;
        if (payload.sortOrder !== undefined) data.sort_order = payload.sortOrder;
        if (payload.isActive !== undefined) data.is_active = payload.isActive;
        return data;
      },
    });
  }
}

export const clientService = new ClientService();
