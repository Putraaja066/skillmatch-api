import { Router } from 'express';
import * as jobsController from '../controllers/jobsController.js';
import { asyncHandler } from '../middlewares/asyncHandler.js';
import { validate } from '../middlewares/validate.js';
import {
  createJobSchema,
  idSchema,
  jobListSchema,
  updateJobSchema,
} from '../middlewares/validationSchemas.js';

const router = Router();

router.get('/', validate(jobListSchema), asyncHandler(jobsController.listJobs));
router.post('/', validate(createJobSchema), asyncHandler(jobsController.createJob));
router.get('/:id', validate(idSchema), asyncHandler(jobsController.getJob));
router.put('/:id', validate(updateJobSchema), asyncHandler(jobsController.updateJob));
router.delete('/:id', validate(idSchema), asyncHandler(jobsController.deleteJob));

export default router;
