import * as applicationsService from '../services/applicationsService.js';

export async function createApplication(req, res) {
  const data = await applicationsService.createApplication(req.validated.body);
  res.status(201).json({ success: true, data, message: 'Lamaran berhasil dibuat.' });
}

export async function listApplications(req, res) {
  const data = await applicationsService.listApplications(
    req.validated.query.applicant_id,
  );
  res.json({ success: true, data, message: 'Daftar lamaran berhasil diambil.' });
}

export async function updateApplication(req, res) {
  const data = await applicationsService.updateApplication(
    req.validated.params.id,
    req.validated.body.status,
  );
  res.json({ success: true, data, message: 'Status lamaran berhasil diperbarui.' });
}

export async function deleteApplication(req, res) {
  await applicationsService.deleteApplication(req.validated.params.id);
  res.json({ success: true, data: null, message: 'Lamaran berhasil dihapus.' });
}
