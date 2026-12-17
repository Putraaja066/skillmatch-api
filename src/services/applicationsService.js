import { AppError } from '../errors/AppError.js';
import * as applicationsRepository from '../repositories/applicationsRepository.js';
import { findApplicantById } from '../repositories/applicantsRepository.js';

export async function createApplication(application) {
  try {
    return await applicationsRepository.createApplication(application);
  } catch (error) {
    if (
      error.code === '23505' &&
      error.constraint === 'applications_job_id_applicant_id_key'
    ) {
      throw new AppError(409, 'Pelamar sudah mengajukan lamaran untuk lowongan ini.');
    }

    if (error.code === '23503') {
      if (error.constraint === 'applications_job_id_fkey') {
        throw new AppError(404, 'Lowongan tidak ditemukan.');
      }
      if (error.constraint === 'applications_applicant_id_fkey') {
        throw new AppError(404, 'Pelamar tidak ditemukan.');
      }
    }

    throw error;
  }
}

export async function listApplications(applicantId) {
  const applicant = await findApplicantById(applicantId);
  if (!applicant) {
    throw new AppError(404, 'Pelamar tidak ditemukan.');
  }
  const applications = await applicationsRepository.listApplicationsByApplicant(applicantId);
  return applications;
}

export async function updateApplication(id, status) {
  const application = await applicationsRepository.updateApplicationStatus(id, status);
  if (!application) {
    throw new AppError(404, 'Lamaran tidak ditemukan.');
  }
  return application;
}

export async function deleteApplication(id) {
  const deleted = await applicationsRepository.deleteApplication(id);
  if (!deleted) {
    throw new AppError(404, 'Lamaran tidak ditemukan.');
  }
}
