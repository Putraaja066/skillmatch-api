WITH inserted_jobs AS (
    INSERT INTO jobs (title, company, type, salary_min, salary_max)
    VALUES
        ('UI/UX Designer', 'Creative Studio', 'Remote', 6000000, 8000000),
        ('Visual Designer', 'Pixel Creative', 'Hybrid', 5000000, 7000000),
        ('Content Creator', 'MediaWorks', 'Remote', 5000000, 7000000)
    RETURNING id, title
)
INSERT INTO job_skills (job_id, skill_name, required_percent)
SELECT inserted_jobs.id, seed.skill_name, seed.required_percent
FROM inserted_jobs
JOIN (
    VALUES
        ('UI/UX Designer', 'Figma', 100),
        ('UI/UX Designer', 'UI Design', 95),
        ('UI/UX Designer', 'UX Research', 85),
        ('Visual Designer', 'Brand Identity', 90),
        ('Visual Designer', 'Illustrator', 90),
        ('Visual Designer', 'Visual Design', 85),
        ('Content Creator', 'Photography', 95),
        ('Content Creator', 'Short-form Video', 80),
        ('Content Creator', 'Social Strategy', 80)
) AS seed(title, skill_name, required_percent) USING (title);
