import * as jobsService from '../services/jobsService.js';

export async function listJobs(req, res) {
  const data = await jobsService.listJobs(req.validated.query);
  res.json({ success: true, data, message: 'Daftar lowongan berhasil diambil.' });
}

export async function getJob(req, res) {
  const data = await jobsService.getJob(req.validated.params.id);
  res.json({ success: true, data, message: 'Detail lowongan berhasil diambil.' });
}

export async function createJob(req, res) {
  const data = await jobsService.createJob(req.validated.body);
  res.status(201).json({ success: true, data, message: 'Lowongan berhasil dibuat.' });
}

export async function updateJob(req, res) {
  const data = await jobsService.updateJob(
    req.validated.params.id,
    req.validated.body,
  );
  res.json({ success: true, data, message: 'Lowongan berhasil diperbarui.' });
}

export async function deleteJob(req, res) {
  await jobsService.deleteJob(req.validated.params.id);
  res.json({ success: true, data: null, message: 'Lowongan berhasil dihapus.' });
}
