import { getDatabaseInfo } from '../config/database.js';
import { env } from '../config/env.js';
import { GALLERY_MAX_PHOTOS, ROLES } from '../config/security.js';
import { EnquiryModel } from '../models/EnquiryModel.js';
import { clientRepository } from '../repositories/ClientRepository.js';
import { enquiryRepository } from '../repositories/EnquiryRepository.js';
import { galleryRepository } from '../repositories/GalleryRepository.js';
import { serviceRepository } from '../repositories/ServiceRepository.js';
import { siteContentRepository } from '../repositories/SiteContentRepository.js';
import { teamRepository } from '../repositories/TeamRepository.js';
import { userRepository } from '../repositories/UserRepository.js';
import { auditService } from './AuditService.js';
import { backupService } from './BackupService.js';

export class DashboardService {
  async getOverview(actor) {
    const [
      settings,
      servicesLive,
      servicesTotal,
      teamCount,
      galleryCount,
      clientsCount,
      enquiryCounts,
      latestEnquiriesRes,
      security24h,
      lockedAccounts,
      backups,
    ] = await Promise.all([
      siteContentRepository.getSettings(),
      serviceRepository.count({ activeOnly: true }),
      serviceRepository.count(),
      teamRepository.count({ activeOnly: true }),
      galleryRepository.count(),
      clientRepository.count({ activeOnly: true }),
      enquiryRepository.countByStatus(),
      enquiryRepository.findFiltered({ status: 'all', limit: 6, offset: 0 }),
      auditService.getSecuritySummary(),
      userRepository.countLockedAccounts(),
      backupService.list(),
    ]);

    const maskPii = actor?.role === ROLES.VIEWER;

    return {
      kpis: {
        newEnquiries: enquiryCounts.new,
        totalEnquiries:
          enquiryCounts.new +
          enquiryCounts.in_progress +
          enquiryCounts.replied +
          enquiryCounts.archived,
        servicesLive,
        servicesTotal,
        galleryPhotos: galleryCount,
        galleryMax: GALLERY_MAX_PHOTOS,
        teamMembers: teamCount,
        valuedClients: clientsCount,
        lastPublishedAt: settings?.last_published_at || null,
      },
      enquiryStatusBreakdown: enquiryCounts,
      latestEnquiries: latestEnquiriesRes.rows.map((r) =>
        EnquiryModel.toDTO(r, { maskPii })
      ),
      securityPosture: {
        databaseEngine: getDatabaseInfo().engine,
        sslEnabled: getDatabaseInfo().ssl,
        encryptionAtRest: 'AES-256-GCM (Enquiry PII)',
        passwordHashing: 'Node scrypt (N=16384, r=8, p=1) + timingSafeEqual',
        tokenStrategy: 'JWT Access (15m) + HttpOnly Rotating Refresh Cookie + Reuse Detection',
        rbacModel: '4-Role / 16-Permission Matrix (super_admin, admin, editor, viewer)',
        rateLimitingActive: true,
        retentionDays: env.ENQUIRY_RETENTION_DAYS,
        lockedAccounts,
        lastBackupAt: backups[0]?.createdAt || null,
        totalBackups: backups.length,
        events24h: security24h,
      },
    };
  }
}

export const dashboardService = new DashboardService();
