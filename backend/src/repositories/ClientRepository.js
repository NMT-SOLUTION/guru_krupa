import { BaseRepository } from './BaseRepository.js';

export class ClientRepository extends BaseRepository {
  constructor() {
    super({
      tableName: 'valued_clients',
      allowedColumns: [
        'name',
        'preset_key',
        'logo_url',
        'website_url',
        'sort_order',
        'is_active',
      ],
    });
  }
}

export const clientRepository = new ClientRepository();
