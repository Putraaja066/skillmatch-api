import { z } from 'zod';

const idParam = z.object({
  id: z.coerce.number().int().positive(),
});

const skill = z.object({
  skill_name: z.string().trim().min(1),
  required_percent: z.coerce.number().int().min(0).max(100),
});

const jobFields = {
  title: z.string().trim().min(1),
  company: z.string().trim().min(1),
  type: z.string().trim().min(1),
  salary_min: z.coerce.number().int().nonnegative().nullable().optional(),
  salary_max: z.coerce.number().int().nonnegative().nullable().optional(),
  description: z.string().nullable().optional(),
  skills: z.array(skill).optional(),
};

export const jobListSchema = {
  query: z.object({
    search: z.string().trim().optional(),
    type: z.string().trim().optional(),
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().max(100).default(10),
  }),
};

export const idSchema = { params: idParam };

export const createJobSchema = {
  body: z.object(jobFields).superRefine(validateSalaryRange),
};

export const updateJobSchema = {
  params: idParam,
  body: z.object(jobFields).superRefine(validateSalaryRange),
};

function validateSalaryRange(job, context) {
  if (
    job.salary_min != null &&
    job.salary_max != null &&
    job.salary_max < job.salary_min
  ) {
    context.addIssue({
      code: 'custom',
      path: ['salary_max'],
      message: 'Gaji maksimum tidak boleh lebih kecil dari gaji minimum.',
    });
  }
}

export const createApplicantSchema = {
  body: z.object({
    name: z.string().trim().min(1),
    email: z.string().trim().email(),
    main_field: z.string().trim().min(1),
  }),
};

export const createApplicationSchema = {
  body: z.object({
    job_id: z.coerce.number().int().positive(),
    applicant_id: z.coerce.number().int().positive(),
  }),
};

export const applicationListSchema = {
  query: z.object({
    applicant_id: z.coerce.number().int().positive(),
  }),
};

export const updateApplicationSchema = {
  params: idParam,
  body: z.object({
    status: z.enum(['pending', 'reviewed', 'accepted', 'rejected']),
  }),
};
