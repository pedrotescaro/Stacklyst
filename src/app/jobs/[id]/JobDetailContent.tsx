'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowLeft, BadgeCheck } from 'lucide-react';
import { PlatformPageShell } from '@/components/PlatformPageShell';
import { PageStage, stageBackClass } from '@/components/stage/PageStage';
import { PageToast, usePageNotice } from '@/components/stage/PageToast';
import { formatJobSalary, getJobLabels } from '@/lib/job-display';
import styles from '../jobs.module.css';
import { isJobAcceptingApplications } from '@/lib/job-availability';
import { JobStageActivity } from '@/components/jobs/JobStageActivity';
import { useLocalizedText } from '@/i18n/useLocalizedText';

interface RecruitmentStage {
  id: string;
  title: string;
  description?: string | null;
  order?: number;
}
interface Application {
  status: string;
  stage_id?: string | null;
  stage?: { id?: string; title: string; type?: string } | null;
  feedback?: string | null;
}
interface JobDetailProps {
  user: any;
  job: {
    id: string;
    title: string;
    description?: string;
    level: string;
    modality: string;
    location?: string | null;
    contract_type?: string;
    salary_min?: number | null;
    salary_max?: number | null;
    status?: string;
    expires_at?: string | Date | null;
    company: { name: string; location?: string | null; is_verified?: boolean };
    technologies: string[];
    stages: RecruitmentStage[];
    requirements?: string[];
    benefits?: string[];
    userApplication?: Application | null;
  };
}

const getStatusLabels = (text: (pt: string, en: string) => string): Record<string, string> => ({
  APPLIED: text('Candidatura enviada', 'Application submitted'),
  IN_REVIEW: text('Em análise', 'Under review'),
  TECHNICAL_CHALLENGE: text('Desafio técnico', 'Technical challenge'),
  DUEL: text('Duelo técnico', 'Technical duel'),
  EVALUATION: text('Avaliação técnica', 'Technical evaluation'),
  INTERVIEW: text('Entrevista', 'Interview'),
  OFFER: text('Proposta', 'Offer'),
  REJECTED: text('Não selecionado', 'Not selected'),
  REVIEWING: text('Em análise', 'Under review'),
  TESTING: text('Desafio técnico', 'Technical challenge'),
  ACCEPTED: text('Aprovado', 'Accepted'),
});
const getNextSteps = (text: (pt: string, en: string) => string): Record<string, string> => ({
  APPLIED: text(
    'Sua candidatura foi recebida. Aguarde a análise da empresa e acompanhe as atualizações nesta página.',
    'Your application was received. Please wait for the company review and check back here for updates.'
  ),
  IN_REVIEW: text(
    'A empresa está analisando sua candidatura. A próxima orientação aparecerá no feedback abaixo.',
    'The company is reviewing your application. Next instructions will appear in the feedback section below.'
  ),
  TECHNICAL_CHALLENGE: text(
    'Sua candidatura está na etapa de desafio técnico. Confira as orientações da empresa no feedback abaixo.',
    'Your application is in the technical challenge stage. Check the feedback section below for details.'
  ),
  DUEL: text(
    'Sua candidatura está na etapa de duelo técnico. Confira as orientações da empresa no feedback abaixo.',
    'Your application is in the technical duel stage. Check the feedback section below for details.'
  ),
  EVALUATION: text(
    'Sua candidatura está em avaliação técnica. Acompanhe o feedback da empresa abaixo.',
    'Your application is in technical evaluation. Check the feedback section below.'
  ),
  INTERVIEW: text(
    'Confira o feedback da empresa para saber as orientações da entrevista.',
    'Check the company feedback below for interview details.'
  ),
  OFFER: text(
    'Sua candidatura avançou para a proposta. Confira os próximos passos no feedback da empresa.',
    'Your application reached the offer stage. Check the next steps in the feedback section below.'
  ),
  REJECTED: text(
    'Sua participação nesta vaga foi encerrada pela empresa. Confira o feedback disponível abaixo.',
    'Your application for this role was concluded by the company. Check any feedback available below.'
  ),
});

export function JobDetailContent({ user, job }: JobDetailProps) {
  const { text, locale } = useLocalizedText();
  const [application, setApplication] = useState<Application | null>(job.userApplication || null);
  const [applying, setApplying] = useState(false);
  const { notice, notify, clear } = usePageNotice();
  const acceptingApplications = isJobAcceptingApplications(job);
  const stages = [...job.stages].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const currentStageId = application?.stage_id ?? application?.stage?.id;
  const statusLabels = getStatusLabels(text);
  const nextSteps = getNextSteps(text);
  const labels = getJobLabels(text);
  const statusLabel = application
    ? (statusLabels[application.status] ?? text('Em acompanhamento', 'In progress'))
    : null;

  const handleApply = async () => {
    if (applying || application || !acceptingApplications) return;
    setApplying(true);
    clear();
    try {
      const response = await fetch(`/api/jobs/${job.id}/apply`, { method: 'POST' });
      const data = await response.json();
      if (!response.ok || !data.application) {
        const message = data.message || data.error;
        notify(
          typeof message === 'string' &&
            !/^[A-Z_]+$/.test(message) &&
            message !== 'Internal server error'
            ? message
            : text(
                'Não foi possível enviar sua candidatura. Tente novamente em instantes.',
                'Could not submit your application. Please try again shortly.'
              ),
          'error'
        );
        return;
      }
      setApplication(data.application);
      notify(
        text(
          'Candidatura enviada! Acompanhe o retorno da empresa nesta página.',
          'Application submitted! Follow the company response on this page.'
        )
      );
    } catch {
      notify(
        text(
          'Não foi possível conectar ao Stacklyst. Verifique sua conexão e tente novamente.',
          'Could not connect to Stacklyst. Please check your connection and try again.'
        ),
        'error'
      );
    } finally {
      setApplying(false);
    }
  };

  const location =
    job.location || job.company.location || text('A combinar com a empresa', 'To be discussed');
  const facts = [
    [
      text('Modelo', 'Modality'),
      labels.modality[job.modality] ?? text('A combinar', 'To be discussed'),
    ],
    [text('Local', 'Location'), location],
    [
      text('Contrato', 'Contract'),
      job.contract_type
        ? (labels.contract[job.contract_type] ?? job.contract_type)
        : text('Não informado', 'Not specified'),
    ],
    [text('Nível', 'Level'), labels.level[job.level] ?? text('A combinar', 'To be discussed')],
  ];

  return (
    <PlatformPageShell user={user}>
      <div className={styles.page}>
        <PageStage
          compact
          tone="ink"
          mood={notice ? (notice.type === 'error' ? 'oops' : 'happy') : 'idle'}
          title={job.title}
          lead={
            <p className={styles.company}>
              {job.company.name}
              {job.company.is_verified && (
                <>
                  <BadgeCheck size={20} aria-hidden="true" />
                  <span className="sr-only">{text('Empresa verificada', 'Verified company')}</span>
                </>
              )}
            </p>
          }
          back={
            <Link
              href="/jobs"
              aria-label={text('Voltar para Vagas', 'Back to Jobs')}
              className={stageBackClass}
            >
              <ArrowLeft size={21} aria-hidden="true" />
            </Link>
          }
          sign={
            <>
              <span className="sr-only">{text('Remuneração:', 'Compensation:')}</span>
              <p className={styles.signSalary}>{formatJobSalary(job, text, locale)}</p>
            </>
          }
          actions={
            application ? (
              <a href="#application">
                {text('Acompanhar minha candidatura', 'Track my application')}
                <ArrowDown size={18} aria-hidden="true" />
              </a>
            ) : acceptingApplications ? (
              <button type="button" onClick={handleApply} disabled={applying} aria-busy={applying}>
                {applying
                  ? text('Enviando candidatura...', 'Submitting application...')
                  : text('Candidatar-se com Stacklyst', 'Apply with Stacklyst')}
              </button>
            ) : (
              <Link href="/jobs">{text('Ver vagas abertas', 'View open jobs')}</Link>
            )
          }
        >
          {!application && (
            <p className={styles.stageNote}>
              {acceptingApplications
                ? text(
                    'A empresa recebe o seu perfil do Stacklyst.',
                    'The company receives your Stacklyst profile.'
                  )
                : text('Inscrições encerradas', 'Applications closed')}
            </p>
          )}
        </PageStage>
        <PageToast notice={notice} onClose={clear} />

        <dl className={styles.facts}>
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        {application && (
          <section
            id="application"
            aria-labelledby="application-title"
            className={`${styles.section} ${styles.application}`}
          >
            <h2 id="application-title">{text('Sua candidatura', 'Your application')}</h2>
            <p className={styles.status}>{statusLabel}</p>
            <p className={styles.copy}>
              {nextSteps[application.status] ??
                text(
                  'Acompanhe o status da candidatura e as orientações da empresa nesta página.',
                  'Track application status and company instructions on this page.'
                )}
            </p>
            <dl className={styles.applicationData}>
              <dt>{text('Etapa atual', 'Current stage')}</dt>
              <dd>
                {application.stage?.title ??
                  text('Aguardando definição da empresa', 'Awaiting company definition')}
              </dd>
            </dl>
            {application.stage?.type &&
              ['DESAFIO_TECNICO', 'DUELO_TECNICO'].includes(application.stage.type) &&
              !['REJECTED', 'OFFER'].includes(application.status) && (
                <JobStageActivity key={application.stage.id} jobId={job.id} />
              )}
            <div className={styles.feedback}>
              <h3>{text('Feedback da empresa', 'Company feedback')}</h3>
              <p className={styles.prose}>
                {application.feedback ||
                  text(
                    'A empresa ainda não enviou feedback. Ele aparece aqui.',
                    'The company has not sent feedback yet. It appears here.'
                  )}
              </p>
            </div>
          </section>
        )}

        <section aria-labelledby="job-description-title" className={styles.section}>
          <h2 id="job-description-title">{text('Sobre a oportunidade', 'About the role')}</h2>
          <p className={styles.prose}>
            {job.description ||
              text(
                'A empresa ainda não adicionou uma descrição para esta vaga.',
                'No description added for this job yet.'
              )}
          </p>
        </section>

        <section aria-labelledby="job-technologies-title" className={styles.section}>
          <h2 id="job-technologies-title">{text('Tecnologias', 'Technologies')}</h2>
          {job.technologies.length ? (
            <div className={styles.tags}>
              {job.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          ) : (
            <p className={styles.copy}>
              {text(
                'A empresa não informou tecnologias específicas.',
                'No specific technologies listed by the company.'
              )}
            </p>
          )}
        </section>

        {!!job.requirements?.length && (
          <section aria-labelledby="job-requirements-title" className={styles.section}>
            <h2 id="job-requirements-title">
              {text('Requisitos e diferenciais', 'Requirements & qualifications')}
            </h2>
            <ul className={styles.plainList}>
              {job.requirements.map((requirement, index) => (
                <li key={`${index}-${requirement}`}>{requirement}</li>
              ))}
            </ul>
          </section>
        )}
        {!!job.benefits?.length && (
          <section aria-labelledby="job-benefits-title" className={styles.section}>
            <h2 id="job-benefits-title">{text('Benefícios', 'Benefits')}</h2>
            <ul className={styles.plainList}>
              {job.benefits.map((benefit, index) => (
                <li key={`${index}-${benefit}`}>{benefit}</li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="job-stages-title" className={styles.section}>
          <h2 id="job-stages-title">{text('Etapas do processo', 'Hiring stages')}</h2>
          {stages.length ? (
            <>
              <ol className={styles.stages}>
                {stages.map((stage, index) => (
                  <li
                    key={stage.id}
                    className={styles.stage}
                    aria-current={currentStageId === stage.id ? 'step' : undefined}
                  >
                    <span
                      className={styles.stageNumber}
                      aria-label={`${text('Etapa', 'Stage')} ${index + 1}`}
                    >
                      {index + 1}
                    </span>
                    <div className={styles.stageBody}>
                      <div className={styles.stageTitle}>
                        <h3>{stage.title}</h3>
                        {currentStageId === stage.id && (
                          <span className={styles.currentStage}>
                            {text('Etapa atual', 'Current stage')}
                          </span>
                        )}
                      </div>
                      {stage.description && <p className={styles.copy}>{stage.description}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <p className={styles.copy}>
              {text(
                'A empresa ainda não definiu as etapas. As orientações serão exibidas na sua candidatura.',
                'The company has not defined stages yet. Instructions will appear under your application.'
              )}
            </p>
          )}
        </section>
      </div>
    </PlatformPageShell>
  );
}
