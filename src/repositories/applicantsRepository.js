import { pool } from '../config/db.js';

export async function createApplicant({ name, email, main_field }) {
  const result = await pool.query(
    `INSERT INTO applicants (name, email, main_field)
     VALUES ($1, $2, $3)
     RETURNING id, name, email, main_field, created_at`,
    [name, email, main_field],
  );
  return result.rows[0];
}

export async function findApplicantById(id) {
  const result = await pool.query(
    `SELECT id, name, email, main_field, created_at
     FROM applicants
     WHERE id = $1`,
    [id],
  );
  return result.rows[0] || null;
}
