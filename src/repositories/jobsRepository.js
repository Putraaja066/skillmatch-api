import { pool } from '../config/db.js';
import { withTransaction } from './transaction.js';

export async function listJobs({ search, type, limit, offset }) {
  const [jobsResult, countResult] = await Promise.all([
    pool.query(
      `SELECT
         j.id,
         j.title,
         j.company,
         j.type,
         j.salary_min,
         j.salary_max,
         j.description,
         j.created_at,
         COALESCE(
           jsonb_agg(
             jsonb_build_object(
               'id', js.id,
               'skill_name', js.skill_name,
               'required_percent', js.required_percent
             )
           ) FILTER (WHERE js.id IS NOT NULL),
           '[]'::jsonb
         ) AS skills
       FROM jobs j
       LEFT JOIN job_skills js ON js.job_id = j.id
       WHERE ($1::text IS NULL OR j.title ILIKE $1 OR j.company ILIKE $1)
         AND ($2::text IS NULL OR j.type = $2)
       GROUP BY j.id
       ORDER BY j.created_at DESC, j.id DESC
       LIMIT $3 OFFSET $4`,
      [search ? `%${search}%` : null, type || null, limit, offset],
    ),
    pool.query(
      `SELECT COUNT(*)::int AS total
       FROM jobs
       WHERE ($1::text IS NULL OR title ILIKE $1 OR company ILIKE $1)
         AND ($2::text IS NULL OR type = $2)`,
      [search ? `%${search}%` : null, type || null],
    ),
  ]);

  return { jobs: jobsResult.rows, total: countResult.rows[0].total };
}

export async function findJobById(id) {
  const result = await pool.query(
    `SELECT
       j.id,
       j.title,
       j.company,
       j.type,
       j.salary_min,
       j.salary_max,
       j.description,
       j.created_at,
       COALESCE(
         jsonb_agg(
           jsonb_build_object(
             'id', js.id,
             'skill_name', js.skill_name,
             'required_percent', js.required_percent
           )
         ) FILTER (WHERE js.id IS NOT NULL),
         '[]'::jsonb
       ) AS skills
     FROM jobs j
     LEFT JOIN job_skills js ON js.job_id = j.id
     WHERE j.id = $1
     GROUP BY j.id`,
    [id],
  );
  return result.rows[0] || null;
}

export async function createJob(job) {
  const id = await withTransaction(async (client) => {
    const result = await client.query(
      `INSERT INTO jobs (title, company, type, salary_min, salary_max, description)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id`,
      [
        job.title,
        job.company,
        job.type,
        job.salary_min ?? null,
        job.salary_max ?? null,
        job.description ?? null,
      ],
    );

    for (const skill of job.skills ?? []) {
      await client.query(
        `INSERT INTO job_skills (job_id, skill_name, required_percent)
         VALUES ($1, $2, $3)`,
        [result.rows[0].id, skill.skill_name, skill.required_percent],
      );
    }

    return result.rows[0].id;
  });

  return findJobById(id);
}

export async function updateJob(id, job) {
  const updatedId = await withTransaction(async (client) => {
    const result = await client.query(
      `UPDATE jobs
       SET title = $2,
           company = $3,
           type = $4,
           salary_min = $5,
           salary_max = $6,
           description = $7
       WHERE id = $1
       RETURNING id`,
      [
        id,
        job.title,
        job.company,
        job.type,
        job.salary_min ?? null,
        job.salary_max ?? null,
        job.description ?? null,
      ],
    );

    if (!result.rows[0]) {
      return null;
    }

    await client.query('DELETE FROM job_skills WHERE job_id = $1', [id]);
    for (const skill of job.skills ?? []) {
      await client.query(
        `INSERT INTO job_skills (job_id, skill_name, required_percent)
         VALUES ($1, $2, $3)`,
        [id, skill.skill_name, skill.required_percent],
      );
    }

    return result.rows[0].id;
  });

  return updatedId === null ? null : findJobById(updatedId);
}

export async function deleteJob(id) {
  const result = await pool.query('DELETE FROM jobs WHERE id = $1 RETURNING id', [id]);
  return result.rowCount > 0;
}
