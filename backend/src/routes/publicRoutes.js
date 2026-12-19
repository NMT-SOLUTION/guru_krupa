import { Router } from 'express';
import { publicController } from '../controllers/publicController.js';
import { publicEnquiryLimiter } from '../middlewares/rateLimiter.js';
import { validate } from '../middlewares/validate.js';
import { publicEnquirySchema } from '../validators/enquiryValidator.js';

const router = Router();

router.get('/health', publicController.health);
router.get('/public/site', publicController.getSiteContent);
router.post(
  '/public/enquiries',
  publicEnquiryLimiter,
  validate({ body: publicEnquirySchema }),
  publicController.submitEnquiry
);

export default router;
