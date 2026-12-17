import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { errorHandler } from './middlewares/errorHandler.js';
import { logging } from './middlewares/logging.js';
import { apiLimiter } from './middlewares/rateLimit.js';
import { notFound } from './middlewares/notFound.js';
import applicantsRoutes from './routes/applicantsRoutes.js';
import applicationsRoutes from './routes/applicationsRoutes.js';
import healthRoutes from './routes/healthRoutes.js';
import jobsRoutes from './routes/jobsRoutes.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN }));
app.use(express.json());
app.use(logging);
app.use('/api', apiLimiter);
app.use('/api/health', healthRoutes);
app.use('/api/jobs', jobsRoutes);
app.use('/api/applicants', applicantsRoutes);
app.use('/api/applications', applicationsRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
