'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  Code2,
  MapPin,
  SlidersHorizontal,
} from 'lucide-react';
import { PlatformPageShell } from '@/components/PlatformPageShell';
import { PlatformButton } from '@/components/PlatformButton';
import { ChoiceKeys } from '@/components/stage/ChoiceKeys';
import { PageStage, SignFact } from '@/components/stage/PageStage';
import { SearchField } from '@/components/stage/SearchField';
import {
  formatJobSalary,
  getCompanyInitials,
  getJobLabels,
  JOB_CONTRACTS,
  JOB_LEVELS,
  JOB_MODALITIES,
} from '@/lib/job-display';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import styles from './jobs.module.css';

export type JobLevel = (typeof JOB_LEVELS)[number];
export type JobModality = (typeof JOB_MODALITIES)[number];
export type JobContract = (typeof JOB_CONTRACTS)[number];
export interface JobItem {
  id: string;
  title: string;
  description: string;
  level: JobLevel;
  technologies: string[];
  modality: JobModality;
  location: string | null;
  contract_type: JobContract;
  salary_min: number | null;
  salary_max: number | null;
  created_at: string;
  company: {
    id: string;
    name: string;
    slug: string;
    logo_url: string | null;
    location: string | null;
    is_verified: boolean;
  };
  stages: { id: string; title: string; type: string; order: number }[];
  _count: { applications: number };
}
export interface JobFilters {
  query: string;
  technology: string;
  location: string;
  levels: JobLevel[];
  modalities: JobModality[];
  contracts: JobContract[];
}
const EMPTY_FILTERS: JobFilters = {
  query: '',
  technology: '',
  location: '',
  levels: [],
  modalities: [],
  contracts: [],
};
function normalizeSearchValue(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}
export function filterJobs(jobs: JobItem[], filters: JobFilters) {
  const query = normalizeSearchValue(filters.query);
  const technology = normalizeSearchValue(filters.technology);
  const location = normalizeSearchValue(filters.location);
  return jobs.filter((job) => {
    const searchableText = normalizeSearchValue(
      [job.title, job.description, job.company.name, ...job.technologies].join(' ')
    );
    const jobLocation = normalizeSearchValue(
      [job.location, job.company.location].filter(Boolean).join(' ')
    );
    return (
      (!query || searchableText.includes(query)) &&
      (!technology ||
        job.technologies.some((item) => normalizeSearchValue(item).includes(technology))) &&
      (!location || jobLocation.includes(location)) &&
      (filters.levels.length === 0 || filters.levels.includes(job.level)) &&
      (filters.modalities.length === 0 || filters.modalities.includes(job.modality)) &&
      (filters.contracts.length === 0 || filters.contracts.includes(job.contract_type))
    );
  });
}
function getFilterCount(filters: JobFilters) {
  return (
    Number(Boolean(filters.query.trim())) +
    Number(Boolean(filters.technology.trim())) +
    Number(Boolean(filters.location.trim())) +
    filters.levels.length +
    filters.modalities.length +
    filters.contracts.length
  );
}
function formatJobAge(createdAt: string, text: (pt: string, en: string) => string) {
  const timestamp = new Date(createdAt).getTime();
  if (!Number.isFinite(timestamp)) return text('Publicação recente', 'Recently posted');
  const days = Math.max(0, Math.floor((Date.now() - timestamp) / 86_400_000));
  if (days === 0) return text('Hoje', 'Today');
  if (days === 1) return text('Há 1 dia', '1 day ago');
  if (days < 30) return text(`Há ${days} dias`, `${days} days ago`);
  const months = Math.max(1, Math.floor(days / 30));
  if (months < 12)
    return text(
      `Há ${months} ${months === 1 ? 'mês' : 'meses'}`,
      `${months} ${months === 1 ? 'month' : 'months'} ago`
    );
  const years = Math.floor(months / 12);
  return text(
    `Há ${years} ${years === 1 ? 'ano' : 'anos'}`,
    `${years} ${years === 1 ? 'year' : 'years'} ago`
  );
}
function JobCard({ job }: { job: JobItem }) {
  const { text, locale } = useLocalizedText();
  const labels = getJobLabels(text);
  const location = job.location || job.company.location || text('Local a combinar', 'Location TBD');
  const hidden = job.technologies.length - 4;
  return (
    <li>
      <Link href={`/jobs/${job.id}`} className={styles.jobLink}>
        <article className={styles.job}>
          <div className={styles.avatar} aria-hidden="true">
            {getCompanyInitials(job.company.name)}
          </div>
          <div className={styles.jobBody}>
            <div className={styles.companyLine}>
              <p>
                {job.company.name}
                {job.company.is_verified && (
                  <>
                    <BadgeCheck size={18} aria-hidden="true" />
                    <span className="sr-only">
                      {text('Empresa verificada', 'Verified company')}
                    </span>
                  </>
                )}
              </p>
              <span>{formatJobAge(job.created_at, text)}</span>
            </div>
            <h3>{job.title}</h3>
            <p className={styles.salary}>{formatJobSalary(job, text, locale)}</p>
            <p className={styles.meta}>
              <span>
                {labels.modality[job.modality] ?? job.modality} · {location}
              </span>
              <span>{labels.contract[job.contract_type] ?? job.contract_type}</span>
              <span>
                {job.stages.length === 0
                  ? text('Etapas a definir', 'Stages TBD')
                  : `${job.stages.length} ${job.stages.length === 1 ? text('etapa', 'stage') : text('etapas', 'stages')}`}
              </span>
            </p>
            <div className={styles.cardFoot}>
              <div className={styles.tags}>
                <span data-strong="true">{labels.level[job.level] ?? job.level}</span>
                {job.technologies.slice(0, 4).map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
                {hidden > 0 && (
                  <span>
                    +{hidden}{' '}
                    {hidden === 1 ? text('tecnologia', 'more') : text('tecnologias', 'more')}
                  </span>
                )}
              </div>
              <span className={styles.arrow} aria-hidden="true">
                <ArrowRight size={20} />
              </span>
            </div>
          </div>
        </article>
      </Link>
    </li>
  );
}
function LoadingJobs() {
  const { text } = useLocalizedText();
  return (
    <div
      aria-label={text('Carregando vagas abertas', 'Loading open jobs')}
      aria-busy="true"
      className={styles.jobList}
    >
      {[0, 1, 2].map((item) => (
        <div key={item} className={styles.job} aria-hidden="true">
          <div className={`dd-skeleton dd-skeleton-post ${styles.avatarBone}`} />
          <div className={styles.jobBody}>
            <div className={`dd-skeleton dd-skeleton-post ${styles.bone}`} />
            <div className={`dd-skeleton dd-skeleton-post ${styles.bone}`} />
            <div className={`dd-skeleton dd-skeleton-post ${styles.bone}`} />
          </div>
        </div>
      ))}
    </div>
  );
}
export function JobsContent({ user }: { user: any }) {
  const { text } = useLocalizedText();
  const [jobs, setJobs] = useState<JobItem[]>([]);
  const [filters, setFilters] = useState<JobFilters>(EMPTY_FILTERS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [requestVersion, setRequestVersion] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    async function loadJobs() {
      setLoading(true);
      setError(false);
      try {
        const response = await fetch('/api/jobs', { signal: controller.signal });
        if (!response.ok) throw new Error('Não foi possível consultar as vagas agora.');
        const data = await response.json();
        if (!controller.signal.aborted) setJobs(Array.isArray(data) ? data : []);
      } catch (loadError) {
        if (!controller.signal.aborted && (loadError as Error).name !== 'AbortError')
          setError(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void loadJobs();
    return () => controller.abort();
  }, [requestVersion]);
  const filteredJobs = useMemo(() => filterJobs(jobs, filters), [jobs, filters]);
  const activeFilterCount = getFilterCount(filters);
  const updateTextFilter = (key: 'query' | 'technology' | 'location', value: string) =>
    setFilters((current) => ({ ...current, [key]: value }));
  const toggleFilter = <T extends JobLevel | JobModality | JobContract>(
    key: 'levels' | 'modalities' | 'contracts',
    value: T
  ) => {
    setFilters((current) => {
      const selected = current[key] as T[];
      return {
        ...current,
        [key]: selected.includes(value)
          ? selected.filter((item) => item !== value)
          : [...selected, value],
      };
    });
  };
  const clearFilters = () => setFilters(EMPTY_FILTERS);
  const labels = getJobLabels(text);
  const options = <T extends string>(
    values: readonly T[],
    names: Record<string, string | undefined>
  ) => values.map((value) => ({ value, label: names[value] ?? value }));
  const recruiter = user?.role === 'RECRUITER' || user?.role === 'ADMIN';
  const nothing = !loading && !error && !filteredJobs.length;

  return (
    <PlatformPageShell user={user}>
      <div className={styles.page}>
        <PageStage
          tone="ink"
          mood={error ? 'oops' : nothing ? 'prompt' : 'idle'}
          title={text('Vagas', 'Jobs')}
          lead={text(
            'Salário e etapas à vista, antes de você se candidatar.',
            'Salary and stages in plain sight, before you apply.'
          )}
          signKey={loading ? 'loading' : `${error}-${jobs.length}`}
          sign={
            loading ? (
              <p>{text('Buscando vagas', 'Looking for jobs')}</p>
            ) : error ? (
              <p>{text('Sem conexão com as vagas', 'Jobs are out of reach')}</p>
            ) : jobs.length ? (
              <SignFact value={`${jobs.length}`}>
                {jobs.length === 1
                  ? text('vaga aberta', 'open job')
                  : text('vagas abertas', 'open jobs')}
              </SignFact>
            ) : (
              <p>{text('Nada aberto hoje', 'Nothing open today')}</p>
            )
          }
          actions={
            recruiter && (
              <Link href="/recruiter">{text('Painel do recrutador', 'Recruiter dashboard')}</Link>
            )
          }
        />
        <section
          className={styles.searchArea}
          aria-label={text('Buscar e filtrar vagas', 'Search and filter jobs')}
        >
          <div className={styles.searchRow}>
            <SearchField
              label={text('Cargo, empresa ou tecnologia', 'Role, company, or technology')}
              placeholder={text('Cargo, empresa ou tecnologia', 'Role, company or technology')}
              value={filters.query}
              onChange={(value) => updateTextFilter('query', value)}
              className={styles.query}
            />
            <PlatformButton
              variant="neutral"
              onClick={() => setFiltersOpen((open) => !open)}
              aria-expanded={filtersOpen}
              aria-controls="jobs-filter-panel"
              className={styles.filterToggle}
            >
              <SlidersHorizontal size={18} aria-hidden="true" />
              {text('Filtros', 'Filters')}
              {activeFilterCount > 0 && (
                <span className={styles.filterCount}>{activeFilterCount}</span>
              )}
              <ChevronDown size={18} aria-hidden="true" className={styles.chevron} />
            </PlatformButton>
          </div>
          <div id="jobs-filter-panel" hidden={!filtersOpen} className={styles.panel}>
            <ChoiceKeys
              legend={text('Modelo de trabalho', 'Work modality')}
              name="modality"
              options={options(JOB_MODALITIES, labels.modality)}
              selected={filters.modalities}
              onToggle={(value) => toggleFilter('modalities', value)}
            />
            <ChoiceKeys
              legend={text('Nível', 'Level')}
              name="level"
              options={options(JOB_LEVELS, labels.level)}
              selected={filters.levels}
              onToggle={(value) => toggleFilter('levels', value)}
            />
            <ChoiceKeys
              legend={text('Modelo de contrato', 'Contract type')}
              name="contract"
              options={options(JOB_CONTRACTS, labels.contract)}
              selected={filters.contracts}
              onToggle={(value) => toggleFilter('contracts', value)}
            />
            <div className={styles.panelFields}>
              <SearchField
                showLabel
                label={text('Tecnologia', 'Technology')}
                placeholder={text('React, Java', 'React, Java')}
                value={filters.technology}
                onChange={(value) => updateTextFilter('technology', value)}
                icon={Code2}
              />
              <SearchField
                showLabel
                label={text('Localização', 'Location')}
                placeholder={text('Cidade ou estado', 'City or state')}
                value={filters.location}
                onChange={(value) => updateTextFilter('location', value)}
                icon={MapPin}
              />
            </div>
          </div>
        </section>
        <section aria-labelledby="jobs-results-title" className={styles.results}>
          <div className={styles.resultsHead}>
            <h2 id="jobs-results-title">{text('Mais recentes', 'Most recent')}</h2>
            <p aria-live="polite">
              {loading
                ? text('Atualizando oportunidades...', 'Updating opportunities...')
                : error
                  ? text('Consulta indisponível', 'Search unavailable')
                  : `${filteredJobs.length} ${filteredJobs.length === 1 ? text('vaga encontrada', 'job found') : text('vagas encontradas', 'jobs found')}`}
            </p>
            {activeFilterCount > 0 && (
              <button type="button" onClick={clearFilters}>
                {text('Limpar', 'Clear')}
              </button>
            )}
          </div>
          {loading ? (
            <LoadingJobs />
          ) : error ? (
            <div className={styles.empty} role="alert">
              <h3>{text('Falha ao carregar as vagas', 'Failed to load jobs')}</h3>
              <p>
                {text(
                  'Verifique sua conexão e tente novamente.',
                  'Check your connection and try again.'
                )}
              </p>
              <PlatformButton onClick={() => setRequestVersion((version) => version + 1)}>
                {text('Tentar novamente', 'Try again')}
              </PlatformButton>
            </div>
          ) : nothing ? (
            <div className={styles.empty}>
              <h3>
                {jobs.length === 0
                  ? text('Nenhuma vaga aberta no momento', 'No open jobs at the moment')
                  : text(
                      'Nenhuma vaga combina com os filtros',
                      'No jobs match the selected filters'
                    )}
              </h3>
              <p>
                {jobs.length === 0
                  ? text(
                      'As próximas aparecem aqui assim que forem publicadas.',
                      'New ones appear here as soon as they are published.'
                    )
                  : text(
                      'Remova um filtro para ver mais vagas.',
                      'Remove a filter to see more jobs.'
                    )}
              </p>
              {activeFilterCount > 0 && (
                <PlatformButton onClick={clearFilters}>
                  {text('Mostrar todas as vagas', 'Show all jobs')}
                </PlatformButton>
              )}
            </div>
          ) : (
            <ul className={styles.jobList}>
              {filteredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </ul>
          )}
        </section>
      </div>
    </PlatformPageShell>
  );
}
