import { describe, expect, it } from 'vitest';
import { FOUNDATION_COURSES } from '@/lib/learning/foundations';
import { onboardingSchema } from '@/lib/onboarding';
import { LANGUAGES, challengeFor } from './content';
import {
  changeMinutes,
  initialAnswers,
  paceFor,
  reachable,
  readDraft,
  toggleBlocker,
  toPreferences,
  type Answers,
  type Language,
} from './flow';

const full: Answers = {
  step: 'play',
  goal: 'job',
  level: 'zero',
  languages: ['PYTHON', 'JS'],
  minutes: 15,
  days: [5, 1, 3],
  blockers: ['forget'],
  solved: true,
};

describe('Onboarding flow', () => {
  it('never opens a question past the first one without an answer', () => {
    expect(reachable(initialAnswers(null), 'play')).toBe('goal');
    expect(reachable({ ...full, solved: false }, 'plan')).toBe('challenge');
    expect(reachable(full, 'play')).toBe('play');
    expect(reachable(full, 'goal')).toBe('goal');
  });
  it('keeps "nothing" apart from the other blockers and remembers which came first', () => {
    expect(toggleBlocker(['forget', 'time'], 'none')).toEqual(['none']);
    expect(toggleBlocker(['none'], 'time')).toEqual(['time']);
    expect(toggleBlocker(['time'], 'forget')).toEqual(['time', 'forget']);
  });
  it('steps through the minutes and stops at both ends', () => {
    expect(changeMinutes(15, 1)).toBe(20);
    expect(changeMinutes(15, -1)).toBe(10);
    expect(changeMinutes(10, -1)).toBe(10);
    expect(changeMinutes(120, 1)).toBe(120);
  });
  it('estimates the plan from the real course', () => {
    const course = { firstLessonId: 'x', lessons: 13, minutes: 117 };
    expect(paceFor(course, { minutes: 15, days: [1, 2, 3, 4, 5] })).toEqual({
      weekly: 75,
      lessonsPerWeek: 8,
      studyDays: 8,
      weeks: 2,
    });
    expect(paceFor(course, { minutes: 15, days: [] }).weeks).toBe(0);
  });
  it('discards a broken draft', () => {
    expect(readDraft('{')).toBeNull();
    expect(readDraft(JSON.stringify({ ...full, languages: ['COBOL'] }))).toBeNull();
    expect(readDraft(JSON.stringify(full))).toEqual(full);
  });
  it('sends what the API accepts, and nothing while an answer is missing', () => {
    const preferences = toPreferences(full, 'following');
    expect(onboardingSchema.parse(preferences)).toMatchObject({
      feed: 'following',
      languages: ['PYTHON', 'JS'],
      study: { days: [1, 3, 5] },
    });
    expect(toPreferences({ ...full, goal: null }, 'for-you')).toBeNull();
  });
  it('has one right answer and a first lesson for every language', () => {
    for (const language of Object.keys(LANGUAGES) as Language[]) {
      for (const level of ['zero', 'coding'] as const)
        expect(challengeFor(language, level).options.filter((option) => option.right)).toHaveLength(
          1
        );
      const course = FOUNDATION_COURSES.find((item) => item.language === language);
      expect(course?.lessons[0].id).toBe(`learn-${language.toLowerCase()}-first-output`);
    }
  });
});
