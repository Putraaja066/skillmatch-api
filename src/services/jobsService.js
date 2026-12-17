import { AppError } from '../errors/AppError.js';
import * as jobsRepository from '../repositories/jobsRepository.js';

export async function listJobs(query) {
  const { page, limit, search, type } = query;
  const { jobs, total } = await jobsRepository.listJobs({
    search: search || null,
    type: type || null,
    limit,
    offset: (page - 1) * limit,
  });

  return {
    jobs,
    pagination: {
      page,
      limit,
      total,
      total_pages: Math.ceil(total / limit),
    },
  };
}

export async function getJob(id) {
  const job = await jobsRepository.findJobById(id);
  if (!job) {
    throw new AppError(404, 'Lowongan tidak ditemukan.');
  }
  return job;
}

export function createJob(job) {
  return jobsRepository.createJob(job);
}

export async function updateJob(id, job) {
  const updated = await jobsRepository.updateJob(id, job);
  if (!updated) {
    throw new AppError(404, 'Lowongan tidak ditemukan.');
  }
  return updated;
}

export async function deleteJob(id) {
  const deleted = await jobsRepository.deleteJob(id);
  if (!deleted) {
    throw new AppError(404, 'Lowongan tidak ditemukan.');
  }
}
