import { AppError } from '../errors/AppError.js';
import { checkDatabase } from '../repositories/healthRepository.js';

export async function getHealth() {
  try {
    await checkDatabase();
    return { status: 'ok', database: 'connected' };
  } catch (error) {
    console.error('Health check database query failed:', error);
    throw new AppError(503, 'Database tidak tersedia.');
  }
}
