'use client';

import { useEffect, type ReactNode } from 'react';
import { useMotionValue } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import { Bot, type BotMood } from '@/components/home/Bot';
import { useTextToSpeech } from '@/hooks/useTextToSpeech';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { LessonText } from './LessonText';
import { useLessonStage } from './lesson-stage';
import styles from './LessonStep.module.css';

/** Reading with the learner, watching the answers, then looking back at them. */
const GAZE: Partial<Record<BotMood, number>> = { idle: 0.55, prompt: 1.2, effort: 0.8 };

/** The question: a title, the robot sitting on the card and what it says inside. */
export function StepPrompt({
  title,
  instruction,
  spoken,
  children,
}: {
  title: ReactNode;
  instruction?: string;
  /** Read aloud instead of the instruction. */
  spoken?: string;
  children?: ReactNode;
}) {
  const { text } = useLocalizedText();
  const { mood } = useLessonStage();
  const { speak, isSpeaking, isSupported } = useTextToSpeech();
  const lookY = useMotionValue(0);
  const said = spoken ?? instruction;

  useEffect(() => lookY.set(GAZE[mood] ?? 0), [lookY, mood]);

  return (
    <div className={styles.prompt}>
      <div className={styles.head}>
        <h2>{title}</h2>
        <div className={styles.arrive}>
          <div className={styles.robot} data-mood={mood} data-testid="lesson-robot">
            <Bot mood={isSpeaking ? 'happy' : mood} lookY={lookY} />
          </div>
        </div>
      </div>
      {(instruction || children) && (
        <div className={`${styles.card} bg-dd-surface`}>
          {instruction && (
            <div className={styles.said}>
              <LessonText text={instruction} />
              {isSupported && said && (
                <button
                  type="button"
                  onClick={() => speak(said)}
                  aria-pressed={isSpeaking}
                  aria-label={text('Ouvir enunciado da questão', 'Listen to the question')}
                  className={styles.speak}
                >
                  <Volume2 aria-hidden="true" />
                </button>
              )}
            </div>
          )}
          {children}
        </div>
      )}
    </div>
  );
}
