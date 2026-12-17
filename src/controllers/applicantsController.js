import * as applicantsService from '../services/applicantsService.js';

export async function createApplicant(req, res) {
  const data = await applicantsService.createApplicant(req.validated.body);
  res.status(201).json({ success: true, data, message: 'Pelamar berhasil dibuat.' });
}

export async function getApplicant(req, res) {
  const data = await applicantsService.getApplicant(req.validated.params.id);
  res.json({ success: true, data, message: 'Detail pelamar berhasil diambil.' });
}
