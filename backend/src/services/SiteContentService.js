import { ClientModel } from '../models/ClientModel.js';
import { GalleryModel } from '../models/GalleryModel.js';
import { ServiceModel } from '../models/ServiceModel.js';
import { SiteContentModel } from '../models/SiteContentModel.js';
import { TeamMemberModel } from '../models/TeamMemberModel.js';
import { clientRepository } from '../repositories/ClientRepository.js';
import { galleryRepository } from '../repositories/GalleryRepository.js';
import { serviceRepository } from '../repositories/ServiceRepository.js';
import { siteContentRepository } from '../repositories/SiteContentRepository.js';
import { teamRepository } from '../repositories/TeamRepository.js';
import { auditService } from './AuditService.js';

export class SiteContentService {
  async getPublicSitePayload() {
    const [settings, about, contact, services, team, clients, gallery] =
      await Promise.all([
        siteContentRepository.getSettings(),
        siteContentRepository.getAbout(),
        siteContentRepository.getContact(),
        serviceRepository.findAll({ activeOnly: true }),
        teamRepository.findAll({ activeOnly: true }),
        clientRepository.findAll({ activeOnly: true }),
        galleryRepository.findAll({ activeOnly: true }),
      ]);

    return {
      settings: SiteContentModel.toSettingsDTO(settings),
      about: SiteContentModel.toAboutDTO(about),
      contact: SiteContentModel.toContactDTO(contact),
      services: services.map((r) => ServiceModel.toDTO(r)),
      team: team.map((r) => TeamMemberModel.toDTO(r)),
      clients: clients.map((r) => ClientModel.toDTO(r)),
      gallery: gallery.map((r) => GalleryModel.toDTO(r)),
    };
  }

  async getBranding() {
    return SiteContentModel.toSettingsDTO(await siteContentRepository.getSettings());
  }

  async updateBranding(payload, actor, context) {
    const updated = await siteContentRepository.updateSettings(payload, actor.id);
    await auditService.log({
      actor,
      context,
      action: 'SITE_BRANDING_UPDATED',
      resource: 'site_settings',
      resourceId: 1,
    });
    return SiteContentModel.toSettingsDTO(updated);
  }

  async getAbout() {
    return SiteContentModel.toAboutDTO(await siteContentRepository.getAbout());
  }

  async updateAbout(payload, actor, context) {
    const updated = await siteContentRepository.updateAbout(payload, actor.id);
    await auditService.log({
      actor,
      context,
      action: 'ABOUT_UPDATED',
      resource: 'about_content',
      resourceId: 1,
    });
    return SiteContentModel.toAboutDTO(updated);
  }

  async getContact() {
    return SiteContentModel.toContactDTO(await siteContentRepository.getContact());
  }

  async updateContact(payload, actor, context) {
    const updated = await siteContentRepository.updateContact(payload, actor.id);
    await auditService.log({
      actor,
      context,
      action: 'CONTACT_INFO_UPDATED',
      resource: 'contact_info',
      resourceId: 1,
    });
    return SiteContentModel.toContactDTO(updated);
  }

  async publish(actor, context) {
    const updated = await siteContentRepository.markPublished(actor.id);
    await auditService.log({
      actor,
      context,
      action: 'SITE_PUBLISHED',
      resource: 'site_settings',
      resourceId: 1,
    });
    return SiteContentModel.toSettingsDTO(updated);
  }
}

export const siteContentService = new SiteContentService();
