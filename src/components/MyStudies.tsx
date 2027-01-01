'use client';

import { useId } from 'react';
import Link from 'next/link';
import { TrailLanguageLogo, isTrailLanguage } from '@/app/trails/TrailLanguageLogo';
import { getLanguageLabel } from '@/components/LanguageTag';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { continueStudyingHref, type ContinueStudyingTrail } from '@/lib/learning/continue-studying';
import { calculateLevel } from '@/lib/learning/rewards';
import { cn } from '@/lib/cn';
import card from './RailCard.module.css';
import styles from './MyStudies.module.css';

/** Every language already started, how far the next level is, and the way back to it. */
export function MyStudies({ trails }: { trails: readonly ContinueStudyingTrail[] }) {
  const { text, isEnglish } = useLocalizedText();
  const heading = useId();
  const locale = isEnglish ? 'en-US' : 'pt-BR';
  const started = trails.filter((trail) => (trail.level ?? 1) > 1 || (trail.xp ?? 0) > 0);

  return (
    <section className={card.card} aria-labelledby={heading}>
      <h2 id={heading} className={card.title}>
        {text('Meus estudos', 'My studies')}
      </h2>
      {started.length === 0 ? (
        <p className={cn(card.text, styles.empty)}>
          {text(
            'Escolha uma linguagem e acompanhe seu progresso aqui.',
            'Choose a language and follow your progress here.'
          )}
        </p>
      ) : (
        <ul className={styles.list}>
          {started.map((trail) => {
            const xp = Math.max(0, trail.xp ?? 0);
            const { level, nextLevelXp } = calculateLevel(xp);
            const label = getLanguageLabel(trail.language);
            return (
              <li key={trail.language} className={styles.study}>
                {isTrailLanguage(trail.language) ? (
                  <TrailLanguageLogo language={trail.language} className={styles.logo} />
                ) : (
                  <span aria-hidden="true" className={cn(styles.logo, styles.other)}>
                    {label.slice(0, 2)}
                  </span>
                )}
                <div className={styles.body}>
                  <p>
                    <span>{label}</span>
                    <span className={styles.xp}>
                      {xp.toLocaleString(locale)}/{nextLevelXp.toLocaleString(locale)} XP
                    </span>
                  </p>
                  <div
                    role="progressbar"
                    aria-label={text(
                      `${label}, nível ${level}: XP para o próximo nível`,
                      `${label}, level ${level}: XP to the next level`
                    )}
                    aria-valuemin={0}
                    aria-valuemax={nextLevelXp}
                    aria-valuenow={Math.min(xp, nextLevelXp)}
                    className={styles.meter}
                  >
                    <div style={{ width: `${Math.min(100, (xp / nextLevelXp) * 100)}%` }} />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <Link href={continueStudyingHref(trails)} className={card.button}>
        {started.length
          ? text('Continuar estudando', 'Continue studying')
          : text('Escolher uma trilha', 'Choose a trail')}
      </Link>
    </section>
  );
}
