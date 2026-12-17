import { getHealth } from '../services/healthService.js';

export async function health(_req, res) {
  const data = await getHealth();
  res.status(200).json({ success: true, data, message: 'API berjalan.' });
}
