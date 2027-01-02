import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { EnadeConfig } from '@/lib/enade/simulator';
import { EnadeShell } from '../_components/EnadeShell';
import { StartAttemptButton } from '../_components/StartAttemptButton';
import { DiscardAttemptButton } from '../_components/DiscardAttemptButton';
import { TopicPractice } from '../_components/TopicPractice';
import { EnadeConfiguration } from '../EnadeConfiguration';
import ui from '../_components/ui.module.css';
import styles from './Simulations.module.css';

export interface RunningAttempt {
  id: string;
  title: string;
  kind: string;
  answered: number;
  total: number;
  updated: string;
}

export interface EditionSummary {
  year: number;
  attempts: number;
  best: number | null;
  last: { percent: number; date: string } | null;
  runningId: string | null;
}

export function SimulationsView({
  running,
  editions,
  initialConfig,
  topics,
  categories,
}: {
  running: RunningAttempt[];
  editions: EditionSummary[];
  initialConfig: EnadeConfig | null;
  topics: { slug: string; title: string; category: string; count: number }[];
  categories: { slug: string; title: string }[];
}) {
  const latest = running[0];
  return (
    <EnadeShell
      title="Simulados"
      letters
      description={
        latest
          ? `Você parou em ${latest.title}, com ${latest.answered} de ${latest.total} respondidas.`
          : 'Faça uma prova oficial inteira, monte a sua ou treine um assunto só.'
      }
      actions={
        latest ? (
          <Link className={ui.primary} href={`/trails/enade/simulados/${latest.id}`}>
            Continuar <ArrowRight size={18} aria-hidden="true" />
          </Link>
        ) : (
          <>
            <a className={ui.primary} href="#provas">
              Escolher uma prova
            </a>
            <a className={ui.secondary} href="#personalizado">
              Montar a minha
            </a>
          </>
        )
      }
    >
      {running.length > 0 && (
        <section className={ui.section} aria-labelledby="running-title">
          <div className={ui.sectionHead}>
            <h2 id="running-title">Em andamento</h2>
            <p>Seu progresso fica salvo e continua em qualquer aparelho.</p>
          </div>
          <ul className={ui.rows}>
            {running.map((attempt) => (
              <li key={attempt.id} className={ui.row}>
                <div className={ui.rowMain}>
                  <p className={ui.rowTitle}>{attempt.title}</p>
                  <p className={ui.rowMeta}>
                    <span>{attempt.kind}</span>
                    <span>
                      {attempt.answered}/{attempt.total} respondidas
                    </span>
                    <span>{attempt.updated}</span>
                  </p>
                  <span className={`${ui.meter} ${styles.meter}`} aria-hidden="true">
                    <span
                      style={{ width: `${(attempt.answered / (attempt.total || 1)) * 100}%` }}
                    />
                  </span>
                </div>
                <div className={ui.rowAside}>
                  <DiscardAttemptButton id={attempt.id} title={attempt.title} />
                  <Link className={ui.primary} href={`/trails/enade/simulados/${attempt.id}`}>
                    Continuar
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section
        className={`${ui.section} ${styles.anchor}`}
        id="provas"
        aria-labelledby="official-title"
      >
        <div className={ui.sectionHead}>
          <h2 id="official-title">Provas oficiais</h2>
          <p>40 questões em 4 horas, na mesma ordem do caderno do Inep.</p>
        </div>
        <ul className={ui.rows}>
          {editions.map((edition) => (
            <li key={edition.year} className={`${ui.row} ${styles.edition}`}>
              <span className={styles.year} aria-hidden="true">
                {edition.year}
              </span>
              <div className={ui.rowMain}>
                <p className={ui.rowTitle}>Enade {edition.year}</p>
                <p className={ui.rowMeta}>
                  {edition.last ? (
                    <>
                      <span>Melhor: {edition.best}%</span>
                      <span>
                        Última: {edition.last.percent}% em {edition.last.date}
                      </span>
                      <span>
                        {edition.attempts} {edition.attempts === 1 ? 'tentativa' : 'tentativas'}
                      </span>
                    </>
                  ) : (
                    <span>{edition.runningId ? 'Em andamento' : 'Você ainda não fez'}</span>
                  )}
                  <a
                    className={styles.pdf}
                    href={`/enade/${edition.year}/prova.pdf`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Caderno em PDF
                  </a>
                </p>
              </div>
              <div className={ui.rowAside}>
                {edition.runningId ? (
                  <Link
                    className={ui.primary}
                    href={`/trails/enade/simulados/${edition.runningId}`}
                  >
                    Continuar
                  </Link>
                ) : (
                  <StartAttemptButton payload={{ kind: 'STANDARD', year: edition.year }}>
                    {edition.attempts ? 'Fazer de novo' : 'Começar'}
                  </StartAttemptButton>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${ui.section} ${styles.anchor}`} id="personalizado">
        <EnadeConfiguration initialConfig={initialConfig} />
      </section>

      <section className={ui.section} aria-labelledby="topic-title">
        <div className={ui.sectionHead}>
          <h2 id="topic-title">Um assunto por vez</h2>
          <p>
            Vêm primeiro as questões que você ainda não acertou. No modo estudo, a correção aparece
            logo depois da resposta.
          </p>
        </div>
        <TopicPractice topics={topics} categories={categories} />
      </section>
    </EnadeShell>
  );
}
