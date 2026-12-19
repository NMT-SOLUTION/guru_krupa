import { Router } from 'express';
import { PERMISSIONS } from '../config/security.js';
import {
  clientController,
  galleryController,
  mediaController,
  serviceController,
  teamController,
} from '../controllers/cmsControllers.js';
import { dashboardController } from '../controllers/dashboardController.js';
import { enquiryController } from '../controllers/enquiryController.js';
import { securityController } from '../controllers/securityController.js';
import { siteContentController } from '../controllers/siteContentController.js';
import { userController } from '../controllers/userController.js';
import { imageUploadMiddleware } from '../helpers/fileUpload.js';
import { authenticate } from '../middlewares/authenticate.js';
import { requirePermission } from '../middlewares/authorize.js';
import { uploadLimiter } from '../middlewares/rateLimiter.js';
import { validate } from '../middlewares/validate.js';
import {
  aboutSchema,
  brandingSchema,
  clientCreateSchema,
  clientUpdateSchema,
  contactSchema,
  galleryCreateSchema,
  galleryUpdateSchema,
  serviceCreateSchema,
  serviceUpdateSchema,
  teamCreateSchema,
  teamUpdateSchema,
} from '../validators/cmsValidator.js';
import { idParamSchema, reorderSchema } from '../validators/common.js';
import {
  adminEnquiryUpdateSchema,
  privacySubjectSchema,
} from '../validators/enquiryValidator.js';
import { createUserSchema, updateUserSchema } from '../validators/userValidator.js';

function mountCrudRoutes(
  router,
  basePath,
  controller,
  { createSchema, updateSchema, readPerm, writePerm }
) {
  router.get(basePath, requirePermission(readPerm), controller.list);
  router.get(
    `${basePath}/:id`,
    requirePermission(readPerm),
    validate({ params: idParamSchema }),
    controller.getById
  );
  router.post(
    basePath,
    requirePermission(writePerm),
    validate({ body: createSchema }),
    controller.create
  );
  router.put(
    `${basePath}/reorder`,
    requirePermission(writePerm),
    validate({ body: reorderSchema }),
    controller.reorder
  );
  router.put(
    `${basePath}/:id`,
    requirePermission(writePerm),
    validate({ params: idParamSchema, body: updateSchema }),
    controller.update
  );
  router.delete(
    `${basePath}/:id`,
    requirePermission(writePerm),
    validate({ params: idParamSchema }),
    controller.remove
  );
}

const router = Router();

// All /api/v1/admin/* endpoints require a valid authenticated JWT
router.use(authenticate);

// 1. Dashboard Overview
router.get(
  '/dashboard',
  requirePermission(PERMISSIONS.DASHBOARD_READ),
  dashboardController.getOverview
);

// 2. Company & Branding + Hero + Publish
router.get(
  '/branding',
  requirePermission(PERMISSIONS.CONTENT_READ),
  siteContentController.getBranding
);
router.put(
  '/branding',
  requirePermission(PERMISSIONS.CONTENT_WRITE),
  validate({ body: brandingSchema }),
  siteContentController.updateBranding
);
router.post(
  '/publish',
  requirePermission(PERMISSIONS.CONTENT_PUBLISH),
  siteContentController.publish
);

// 3. About Us
router.get(
  '/about',
  requirePermission(PERMISSIONS.CONTENT_READ),
  siteContentController.getAbout
);
router.put(
  '/about',
  requirePermission(PERMISSIONS.CONTENT_WRITE),
  validate({ body: aboutSchema }),
  siteContentController.updateAbout
);

// 4. Contact & Support
router.get(
  '/contact',
  requirePermission(PERMISSIONS.CONTENT_READ),
  siteContentController.getContact
);
router.put(
  '/contact',
  requirePermission(PERMISSIONS.CONTENT_WRITE),
  validate({ body: contactSchema }),
  siteContentController.updateContact
);

// 5–8. DRY CRUD Routes: Services, Team, Gallery (max 100), Valued Clients
mountCrudRoutes(router, '/services', serviceController, {
  createSchema: serviceCreateSchema,
  updateSchema: serviceUpdateSchema,
  readPerm: PERMISSIONS.CONTENT_READ,
  writePerm: PERMISSIONS.CONTENT_WRITE,
});

mountCrudRoutes(router, '/team', teamController, {
  createSchema: teamCreateSchema,
  updateSchema: teamUpdateSchema,
  readPerm: PERMISSIONS.CONTENT_READ,
  writePerm: PERMISSIONS.CONTENT_WRITE,
});

mountCrudRoutes(router, '/gallery', galleryController, {
  createSchema: galleryCreateSchema,
  updateSchema: galleryUpdateSchema,
  readPerm: PERMISSIONS.CONTENT_READ,
  writePerm: PERMISSIONS.CONTENT_WRITE,
});

mountCrudRoutes(router, '/clients', clientController, {
  createSchema: clientCreateSchema,
  updateSchema: clientUpdateSchema,
  readPerm: PERMISSIONS.CONTENT_READ,
  writePerm: PERMISSIONS.CONTENT_WRITE,
});

// Secure Media Uploads (Magic-byte verified JPEG/PNG/WEBP)
router.post(
  '/media/upload',
  uploadLimiter,
  requirePermission(PERMISSIONS.UPLOADS_WRITE),
  imageUploadMiddleware.single('file'),
  mediaController.uploadImage
);

// 9. Enquiries & Data Privacy Compliance (GDPR Export / Erasure / Retention)
router.get(
  '/enquiries',
  requirePermission(PERMISSIONS.ENQUIRIES_READ),
  enquiryController.list
);
router.patch(
  '/enquiries/:id',
  requirePermission(PERMISSIONS.ENQUIRIES_WRITE),
  validate({ params: idParamSchema, body: adminEnquiryUpdateSchema }),
  enquiryController.update
);
router.delete(
  '/enquiries/:id',
  requirePermission(PERMISSIONS.ENQUIRIES_DELETE),
  validate({ params: idParamSchema }),
  enquiryController.remove
);

router.post(
  '/privacy/export',
  requirePermission(PERMISSIONS.PRIVACY_MANAGE),
  validate({ body: privacySubjectSchema }),
  enquiryController.privacyExport
);
router.post(
  '/privacy/anonymize',
  requirePermission(PERMISSIONS.PRIVACY_MANAGE),
  validate({ body: privacySubjectSchema }),
  enquiryController.privacyAnonymize
);
router.post(
  '/privacy/purge-expired',
  requirePermission(PERMISSIONS.PRIVACY_MANAGE),
  enquiryController.privacyPurgeExpired
);

// 10. Settings: Users & RBAC, Security Audit Logs, Backups & DR
router.get(
  '/users',
  requirePermission(PERMISSIONS.USERS_READ),
  userController.list
);
router.post(
  '/users',
  requirePermission(PERMISSIONS.USERS_MANAGE),
  validate({ body: createUserSchema }),
  userController.create
);
router.patch(
  '/users/:id',
  requirePermission(PERMISSIONS.USERS_MANAGE),
  validate({ params: idParamSchema, body: updateUserSchema }),
  userController.update
);
router.delete(
  '/users/:id',
  requirePermission(PERMISSIONS.USERS_MANAGE),
  validate({ params: idParamSchema }),
  userController.remove
);

router.get(
  '/security/audit-logs',
  requirePermission(PERMISSIONS.AUDIT_READ),
  securityController.listAuditLogs
);
router.get(
  '/backups',
  requirePermission(PERMISSIONS.BACKUP_READ),
  securityController.listBackups
);
router.post(
  '/backups',
  requirePermission(PERMISSIONS.BACKUP_MANAGE),
  securityController.createBackup
);
router.post(
  '/backups/:id/restore',
  requirePermission(PERMISSIONS.BACKUP_RESTORE),
  validate({ params: idParamSchema }),
  securityController.restoreBackup
);

export default router;
