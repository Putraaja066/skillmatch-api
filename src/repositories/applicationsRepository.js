import { pool } from '../config/db.js';

export async function createApplication({ job_id, applicant_id }) {
  const result = await pool.query(
    `INSERT INTO applications (job_id, applicant_id)
     VALUES ($1, $2)
     RETURNING id, job_id, applicant_id, status, created_at`,
    [job_id, applicant_id],
  );
  return result.rows[0];
}

export async function listApplicationsByApplicant(applicantId) {
  const result = await pool.query(
    `SELECT
       a.id,
       a.applicant_id,
       a.status,
       a.created_at,
       jsonb_build_object(
         'id', j.id,
         'title', j.title,
         'company', j.company,
         'type', j.type,
         'salary_min', j.salary_min,
         'salary_max', j.salary_max,
         'description', j.description,
         'created_at', j.created_at,
         'skills', COALESCE(
           (
             SELECT jsonb_agg(
               jsonb_build_object(
                 'id', js.id,
                 'skill_name', js.skill_name,
                 'required_percent', js.required_percent
               )
             )
             FROM job_skills js
             WHERE js.job_id = j.id
           ),
           '[]'::jsonb
         )
       ) AS job
     FROM applications a
     JOIN jobs j ON j.id = a.job_id
     WHERE a.applicant_id = $1
     ORDER BY a.created_at DESC, a.id DESC`,
    [applicantId],
  );
  return result.rows;
}

export async function updateApplicationStatus(id, status) {
  const result = await pool.query(
    `UPDATE applications
     SET status = $2
     WHERE id = $1
     RETURNING id, job_id, applicant_id, status, created_at`,
    [id, status],
  );
  return result.rows[0] || null;
}

export async function deleteApplication(id) {
  const result = await pool.query(
    'DELETE FROM applications WHERE id = $1 RETURNING id',
    [id],
  );
  return result.rowCount > 0;
}
