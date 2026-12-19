import { TeamMemberModel } from '../models/TeamMemberModel.js';
import { teamRepository } from '../repositories/TeamRepository.js';
import { BaseCrudService } from './BaseCrudService.js';

export class TeamService extends BaseCrudService {
  constructor() {
    super({
      repository: teamRepository,
      model: TeamMemberModel,
      resourceName: 'team_member',
      toDbCreate: (payload) => ({
        name: payload.name,
        role: payload.role,
        qualification: payload.qualification ?? '',
        bio: payload.bio ?? '',
        photo_url: payload.photoUrl ?? '',
        sort_order: payload.sortOrder,
        is_active: payload.isActive ?? true,
      }),
      toDbUpdate: (payload) => {
        const data = {};
        if (payload.name !== undefined) data.name = payload.name;
        if (payload.role !== undefined) data.role = payload.role;
        if (payload.qualification !== undefined) {
          data.qualification = payload.qualification;
        }
        if (payload.bio !== undefined) data.bio = payload.bio;
        if (payload.photoUrl !== undefined) data.photo_url = payload.photoUrl;
        if (payload.sortOrder !== undefined) data.sort_order = payload.sortOrder;
        if (payload.isActive !== undefined) data.is_active = payload.isActive;
        return data;
      },
    });
  }
}

export const teamService = new TeamService();
