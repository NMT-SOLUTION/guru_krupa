import { BaseRepository } from './BaseRepository.js';

export class TeamRepository extends BaseRepository {
  constructor() {
    super({
      tableName: 'team_members',
      allowedColumns: [
        'name',
        'role',
        'qualification',
        'bio',
        'photo_url',
        'sort_order',
        'is_active',
      ],
    });
  }
}

export const teamRepository = new TeamRepository();
