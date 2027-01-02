type Text = (pt: string, en: string) => string;

export const JOB_LEVELS = ['ESTAGIO', 'JUNIOR', 'PLENO', 'SENIOR', 'ESPECIALISTA'] as const;
export const JOB_MODALITIES = ['REMOTE', 'HYBRID', 'ONSITE'] as const;
export const JOB_CONTRACTS = ['CLT', 'PJ', 'ESTAGIO'] as const;

export function getJobLabels(text: Text) {
  const level: Record<string, string | undefined> = {
    ESTAGIO: text('Estágio', 'Internship'),
    JUNIOR: text('Júnior', 'Junior'),
    PLENO: text('Pleno', 'Mid-level'),
    SENIOR: text('Sênior', 'Senior'),
    ESPECIALISTA: text('Especialista', 'Specialist'),
  };
  const modality: Record<string, string | undefined> = {
    REMOTE: text('Remoto', 'Remote'),
    HYBRID: text('Híbrido', 'Hybrid'),
    ONSITE: text('Presencial', 'On-site'),
  };
  const contract: Record<string, string | undefined> = {
    CLT: text('CLT', 'Full-time (CLT)'),
    PJ: text('PJ', 'Contractor (PJ)'),
    ESTAGIO: text('Estágio', 'Internship'),
  };
  return { level, modality, contract };
}

export function formatJobSalary(
  job: { salary_min?: number | null; salary_max?: number | null },
  text: Text,
  locale: string
) {
  const format = (value: number) =>
    new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    }).format(value);
  if (job.salary_min != null && job.salary_max != null) {
    return job.salary_min === job.salary_max
      ? format(job.salary_min)
      : `${format(job.salary_min)} – ${format(job.salary_max)}`;
  }
  if (job.salary_min != null) return `${text('A partir de', 'From')} ${format(job.salary_min)}`;
  if (job.salary_max != null) return `${text('Até', 'Up to')} ${format(job.salary_max)}`;
  return text('Salário não informado', 'Salary undisclosed');
}

export function getCompanyInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}
