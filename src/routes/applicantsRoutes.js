import { Router } from 'express';
import * as applicantsController from '../controllers/applicantsController.js';
import { asyncHandler } from '../middlewares/asyncHandler.js';
import { validate } from '../middlewares/validate.js';
import {
  createApplicantSchema,
  idSchema,
} from '../middlewares/validationSchemas.js';

const router = Router();

router.post(
  '/',
  validate(createApplicantSchema),
  asyncHandler(applicantsController.createApplicant),
);
router.get('/:id', validate(idSchema), asyncHandler(applicantsController.getApplicant));

export default router;
