import { AppError } from '../errors/AppError.js';
import * as applicantsRepository from '../repositories/applicantsRepository.js';

export async function createApplicant(applicant) {
  try {
    return await applicantsRepository.createApplicant(applicant);
  } catch (error) {
    if (error.code === '23505' && error.constraint === 'applicants_email_key') {
      throw new AppError(409, 'Email sudah terdaftar.');
    }
    throw error;
  }
}

export async function getApplicant(id) {
  const applicant = await applicantsRepository.findApplicantById(id);
  if (!applicant) {
    throw new AppError(404, 'Pelamar tidak ditemukan.');
  }
  return applicant;
}
