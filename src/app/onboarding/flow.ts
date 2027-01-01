import { z } from 'zod';
import {
  onboardingLanguageSchema,
  studySchema,
  type OnboardingPreferences,
} from '@/lib/onboarding';

/**
 * Three parts, in this order: who the person is, what gets in the way, and how
 * Stacklyst deals with it. The robot opens the conversation and closes it.
 */
export const STEPS = [
  'hello',
  'goal',
  'level',
  'languages',
  'pace',
  'blockers',
  'challenge',
  'plan',
  'play',
] as const;
export type Step = (typeof STEPS)[number];

export const PART: Record<Step, 0 | 1 | 2 | 3> = {
  hello: 0,
  goal: 1,
  level: 1,
  languages: 1,
  pace: 1,
  blockers: 2,
  challenge: 3,
  plan: 3,
  play: 3,
};

export type Language = OnboardingPreferences['languages'][number];
export type Goal = z.infer<typeof studySchema>['goal'];
export type Level = z.infer<typeof studySchema>['level'];
export type Blocker = z.infer<typeof studySchema>['blockers'][number];

export const MINUTES = [10, 15, 20, 30, 45, 60, 90, 120] as const;

const answersSchema = z.object({
  step: z.enum(STEPS),
  goal: studySchema.shape.goal.nullable(),
  level: studySchema.shape.level.nullable(),
  /** In the order they were picked: the first one is the course that opens. */
  languages: z.array(onboardingLanguageSchema).max(6),
  minutes: z.number().int().min(5).max(240),
  days: z.array(z.number().int().min(0).max(6)).max(7),
  blockers: z.array(z.enum(['start', 'stuck', 'forget', 'quit', 'time', 'alone', 'none'])).max(7),
  /** The challenge was answered correctly. */
  solved: z.boolean(),
});
export type Answers = z.infer<typeof answersSchema>;

/** Someone who already answered sees what they picked and can change it. */
export function initialAnswers(saved: OnboardingPreferences | null): Answers {
  return {
    step: 'hello',
    goal: saved?.study?.goal ?? null,
    level: saved?.study?.level ?? null,
    languages: saved?.languages ?? [],
    minutes: saved?.study?.minutes ?? 15,
    days: saved?.study?.days ?? [1, 2, 3, 4, 5],
    blockers: saved?.study?.blockers ?? [],
    solved: false,
  };
}

export function readDraft(value: string | null): Answers | null {
  if (!value) return null;
  try {
    const result = answersSchema.safeParse(JSON.parse(value));
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

export function neighbour(step: Step, direction: 1 | -1): Step | null {
  return STEPS[STEPS.indexOf(step) + direction] ?? null;
}

/** Whether the answer on this screen is enough to go on. */
export function isAnswered(answers: Answers, step: Step = answers.step): boolean {
  switch (step) {
    case 'goal':
      return answers.goal !== null;
    case 'level':
      return answers.level !== null;
    case 'languages':
      return answers.languages.length > 0;
    case 'pace':
      return answers.days.length > 0;
    case 'blockers':
      return answers.blockers.length > 0;
    case 'challenge':
      return answers.solved;
    default:
      return true;
  }
}

/** The furthest screen these answers allow, so a link never skips a question. */
export function reachable(answers: Answers, wanted: Step): Step {
  const missing = STEPS.find((step) => !isAnswered(answers, step));
  if (!missing) return wanted;
  return STEPS[Math.min(STEPS.indexOf(wanted), STEPS.indexOf(missing))];
}

export function toggle<T>(list: readonly T[], item: T): T[] {
  return list.includes(item) ? list.filter((other) => other !== item) : [...list, item];
}

/** "Nothing gets in the way" does not live with the others. */
export function toggleBlocker(list: readonly Blocker[], item: Blocker): Blocker[] {
  if (list.includes(item)) return list.filter((other) => other !== item);
  return item === 'none' ? ['none'] : [...list.filter((other) => other !== 'none'), item];
}

export function changeMinutes(current: number, direction: 1 | -1): number {
  const list: readonly number[] = direction > 0 ? MINUTES : [...MINUTES].reverse();
  return list.find((value) => (direction > 0 ? value > current : value < current)) ?? current;
}

export interface Course {
  firstLessonId: string;
  lessons: number;
  minutes: number;
}

/** Comes from the catalog's own time estimates, so it is always shown as "about". */
export function paceFor(course: Course, answers: Pick<Answers, 'minutes' | 'days'>) {
  const weekly = answers.minutes * answers.days.length;
  const perLesson = course.minutes / course.lessons;
  const studyDays = Math.ceil(course.minutes / answers.minutes);
  return {
    weekly,
    lessonsPerWeek: Math.floor(weekly / perLesson),
    studyDays,
    weeks: answers.days.length ? Math.ceil(studyDays / answers.days.length) : 0,
  };
}

export function toPreferences(
  answers: Answers,
  feed: OnboardingPreferences['feed']
): OnboardingPreferences | null {
  if (!answers.goal || !answers.level || !answers.languages.length) return null;
  if (!answers.blockers.length || !answers.days.length) return null;
  return {
    feed,
    languages: answers.languages,
    study: {
      goal: answers.goal,
      level: answers.level,
      blockers: answers.blockers,
      minutes: answers.minutes,
      days: [...answers.days].sort((a, b) => a - b),
    },
  };
}
