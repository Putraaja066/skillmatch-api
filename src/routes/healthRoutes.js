import { Router } from 'express';
import { health } from '../controllers/healthController.js';
import { asyncHandler } from '../middlewares/asyncHandler.js';

const router = Router();

router.get('/', asyncHandler(health));

export default router;
