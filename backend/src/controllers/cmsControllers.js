import { sendCreated } from '../helpers/apiResponse.js';
import { asyncHandler } from '../helpers/asyncHandler.js';
import { persistVerifiedImage } from '../helpers/fileUpload.js';
import { auditService } from '../services/AuditService.js';
import { clientService } from '../services/ClientService.js';
import { galleryService } from '../services/GalleryService.js';
import { serviceCatalogService } from '../services/ServiceCatalogService.js';
import { teamService } from '../services/TeamService.js';
import { createCrudController } from './BaseCrudController.js';

export const serviceController = createCrudController(
  serviceCatalogService,
  'Service'
);
export const teamController = createCrudController(teamService, 'Team member');
export const galleryController = createCrudController(
  galleryService,
  'Gallery photo'
);
export const clientController = createCrudController(
  clientService,
  'Valued client'
);

export const mediaController = {
  uploadImage: asyncHandler(async (req, res) => {
    const folder = String(req.body?.folder || 'general');
    const saved = await persistVerifiedImage(req.file, folder);

    await auditService.log({
      actor: req.user,
      context: req.context,
      action: 'MEDIA_UPLOADED',
      resource: 'media',
      metadata: {
        folder,
        mime: saved.mimeType,
        sizeBytes: saved.sizeBytes,
        url: saved.url,
      },
    });

    return sendCreated(res, saved, 'Image uploaded securely.');
  }),
};
