'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import type { Language } from '@prisma/client';
import { Pills } from '@/components/Pills';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import type { DuelProblem } from '@/lib/duel-problems';
import { DUEL_LANGUAGES, difficultyLabel } from './labels';
import styles from './DuelsContent.module.css';

/** Builds a challenge with tests and publishes it for the community. */
export function CreateDuel({ onPublished }: { onPublished: () => Promise<void> }) {
  const { text } = useLocalizedText();
  const router = useRouter();
  const reduced = useReducedMotion();
  const [language, setLanguage] = useState<Language>('TS');
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [topic, setTopic] = useState('');
  const [problem, setProblem] = useState<DuelProblem | null>(null);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<'build' | 'publish' | null>(null);

  const offline = text(
    'Erro de conexão. Verifique sua internet e tente novamente.',
    'Connection error. Check your internet and try again.'
  );

  const build = async () => {
    setPending('build');
    setError(null);
    try {
      const response = await fetch('/api/duels/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          difficulty,
          topic: topic.trim() || undefined,
          excludeIds: recentIds,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.problem) {
        setRecentIds((ids) => [...ids.slice(-19), data.problem.id]);
        setProblem(data.problem);
      } else {
        setProblem(null);
        setError(
          data.error ??
            text(
              'Não deu para montar o desafio. Tente de novo.',
              'Could not build the challenge. Try again.'
            )
        );
      }
    } catch {
      setError(offline);
    } finally {
      setPending(null);
    }
  };

  const publish = async () => {
    if (!problem) return;
    setPending('publish');
    setError(null);
    try {
      const response = await fetch('/api/duels', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problem_id: problem.id,
          problem_title: problem.title,
          problem_body: problem.description,
          language,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok)
        setError(
          data.error ??
            text(
              'Não deu para publicar o desafio. Tente de novo.',
              'Could not publish the challenge. Try again.'
            )
        );
      else if (data.duel?.id) router.push(`/duels/${data.duel.id}`);
      else await onPublished();
    } catch {
      setError(offline);
    } finally {
      setPending(null);
    }
  };

  return (
    <motion.section
      id="create-duel"
      className={styles.create}
      aria-labelledby="create-duel-title"
      initial={reduced ? false : { y: -16 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
    >
      <h2 id="create-duel-title">{text('Monte o seu desafio', 'Build your challenge')}</h2>
      <div className={styles.choice}>
        <span>{text('Linguagem', 'Language')}</span>
        <Pills
          label={text('Linguagem do desafio', 'Challenge language')}
          value={language}
          options={DUEL_LANGUAGES}
          onChange={setLanguage}
        />
      </div>
      <div className={styles.choice}>
        <span>{text('Dificuldade', 'Difficulty')}</span>
        <Pills
          label={text('Dificuldade', 'Difficulty')}
          value={difficulty}
          options={[
            { id: 'easy', label: text('Fácil', 'Easy') },
            { id: 'medium', label: text('Médio', 'Medium') },
            { id: 'hard', label: text('Difícil', 'Hard') },
          ]}
          onChange={setDifficulty}
        />
      </div>
      <div className={styles.choice}>
        <label htmlFor="duel-topic">{text('Tema (opcional)', 'Topic (optional)')}</label>
        <input
          id="duel-topic"
          type="text"
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          placeholder={text('Strings, recursão, matrizes…', 'Strings, recursion, matrices…')}
        />
      </div>

      {error && (
        <p className={styles.alert} role="alert">
          {error}
        </p>
      )}

      {problem && (
        <motion.div
          key={problem.id}
          className={styles.preview}
          initial={reduced ? false : { y: 18 }}
          animate={{ y: 0 }}
          transition={{ type: 'spring', stiffness: 420, damping: 30 }}
        >
          <h3>{problem.title}</h3>
          <p>
            {difficultyLabel(problem.difficulty, text)} · {problem.testCases.length}{' '}
            {text('testes', 'tests')} · <code>{problem.functionName}()</code>
          </p>
          <p className={styles.statement}>{problem.description.replaceAll('`', '')}</p>
          <ul>
            {problem.testCases.map((test) => (
              <li key={test.id}>
                <span>{test.description}</span>
                <code>
                  {test.inputDisplay} → {test.expectedDisplay}
                </code>
              </li>
            ))}
          </ul>
        </motion.div>
      )}

      <div className={styles.createActions}>
        {problem && (
          <button
            type="button"
            className={styles.primary}
            onClick={publish}
            disabled={pending !== null}
          >
            {pending === 'publish'
              ? text('Publicando…', 'Publishing…')
              : text('Publicar desafio', 'Publish challenge')}
          </button>
        )}
        <button
          type="button"
          className={styles.primary}
          data-quiet={problem ? '' : undefined}
          onClick={build}
          disabled={pending !== null}
        >
          {pending === 'build'
            ? text('Montando…', 'Building…')
            : problem
              ? text('Montar outro', 'Build another')
              : text('Montar desafio', 'Build challenge')}
        </button>
      </div>
    </motion.section>
  );
}
