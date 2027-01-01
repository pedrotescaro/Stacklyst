'use client';

import { useRef, useState } from 'react';
import { useIsomorphicLayoutEffect } from '@/components/home/scroll';
import { LessonSessionHeader } from '@/app/lesson/[lessonId]/LessonSessionHeader';
import { LessonFooter } from '@/components/lesson/LessonFooter';
import { OutputPredictionStep } from '@/components/lesson/renderers/OutputPredictionStep';
import { LessonStageContext } from '@/components/lesson/lesson-stage';
import type { LessonStep } from '@/lib/lessons/types';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import lessonStyles from '@/app/lesson/[lessonId]/LessonClient.module.css';
import { Cascade, CascadeItem } from '../../demo-motion';
import { DEMO_USER, demoCopy } from '../../demo-data';

const noop = () => {};
const ANSWER = 0;

export type LessonStage = 'reading' | 'selected' | 'verifying' | 'correct';
const MOODS = {
  reading: 'idle',
  selected: 'prompt',
  verifying: 'effort',
  correct: 'happy',
} as const;

/**
 * The real lesson surface (`LessonClient`) for the second step of a
 * foundations lesson: toolbar, output-prediction exercise and footer.
 */
export function LessonBeat({ stage }: { stage: LessonStage }) {
  const { text } = useLocalizedText();
  const { lesson } = demoCopy(text).trails;
  const step: LessonStep = {
    id: 'learn-js-variables-step-2',
    type: 'output_prediction',
    title: text('Leia antes de executar', 'Read before running'),
    instruction: lesson.instruction,
    codeSnippet: lesson.code,
    options: lesson.options,
    correctOptionIndex: ANSWER,
    explanation: lesson.explanation,
    xp: DEMO_USER.lesson_xp,
  };
  const answered = stage === 'correct';
  const earnedXp = answered ? DEMO_USER.lesson_xp : 0;
  const content = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  // The taller footer covers the answers on a phone: scroll the chosen one above it.
  useIsomorphicLayoutEffect(() => {
    const element = content.current;
    const body = element?.parentElement;
    const answer = element?.querySelectorAll('[data-lesson-options] button')[ANSWER];
    if (!element || !body || !answer || !answered) {
      setOffset(0);
      return;
    }
    const scale = element.offsetWidth
      ? element.getBoundingClientRect().width / element.offsetWidth
      : 1;
    const room = body.getBoundingClientRect().bottom - answer.getBoundingClientRect().bottom;
    setOffset(Math.min(0, room / scale - 20));
  }, [answered]);

  return (
    <Cascade className={lessonStyles.surface} data-testid="demo-lesson">
      <CascadeItem>
        <LessonSessionHeader
          title={lesson.title}
          combo={answered ? 1 : 0}
          earnedXp={earnedXp}
          lives={5}
          maxLives={5}
          currentStepIndex={1}
          totalSteps={3}
          onExit={noop}
        />
      </CascadeItem>
      <CascadeItem as="main" className={lessonStyles.lessonBody}>
        <div
          ref={content}
          className={lessonStyles.stepContent}
          style={offset ? { transform: `translateY(${offset}px)` } : undefined}
        >
          <LessonStageContext value={{ language: lesson.language, mood: MOODS[stage] }}>
            <OutputPredictionStep
              step={step}
              selectedOption={stage === 'reading' ? null : 0}
              onSelectOption={noop}
              disabled={answered}
              answered={answered}
              answerCorrect={answered}
            />
          </LessonStageContext>
        </div>
      </CascadeItem>
      <CascadeItem className="mt-auto">
        <LessonFooter
          answered={answered}
          isCorrect={answered}
          feedbackMessage={answered ? lesson.explanation : undefined}
          earnedXp={earnedXp}
          combo={answered ? 1 : 0}
          canVerify={stage !== 'reading'}
          isVerifying={stage === 'verifying'}
          onVerify={noop}
          onContinue={noop}
          onRetry={noop}
        />
      </CascadeItem>
    </Cascade>
  );
}
