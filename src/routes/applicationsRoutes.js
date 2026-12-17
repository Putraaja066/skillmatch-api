import { Router } from 'express';
import * as applicationsController from '../controllers/applicationsController.js';
import { asyncHandler } from '../middlewares/asyncHandler.js';
import { validate } from '../middlewares/validate.js';
import {
  applicationListSchema,
  createApplicationSchema,
  idSchema,
  updateApplicationSchema,
} from '../middlewares/validationSchemas.js';

const router = Router();

router.get(
  '/',
  validate(applicationListSchema),
  asyncHandler(applicationsController.listApplications),
);
router.post(
  '/',
  validate(createApplicationSchema),
  asyncHandler(applicationsController.createApplication),
);
router.patch(
  '/:id',
  validate(updateApplicationSchema),
  asyncHandler(applicationsController.updateApplication),
);
router.delete(
  '/:id',
  validate(idSchema),
  asyncHandler(applicationsController.deleteApplication),
);

export default router;
