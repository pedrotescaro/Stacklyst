import { z } from 'zod';
import { feedLanguageSchema, feedSettingsSchema } from './feed-preferences';

export const ONBOARDING_STATE_KEY = 'web:onboarding';
export const onboardingLanguageSchema = feedLanguageSchema;
/** What the person said about themselves. Only the onboarding writes it. */
export const studySchema = z.object({
  goal: z.enum(['job', 'school', 'project', 'work', 'curious']),
  level: z.enum(['zero', 'basic', 'coding']),
  /** In the order they were picked: the first one weighs the most. */
  blockers: z
    .array(z.enum(['start', 'stuck', 'forget', 'quit', 'time', 'alone', 'none']))
    .min(1)
    .max(7),
  minutes: z.number().int().min(5).max(240),
  /** Days of the week, 0 is Sunday. */
  days: z.array(z.number().int().min(0).max(6)).min(1).max(7),
});
export type Study = z.infer<typeof studySchema>;
export const onboardingSchema = z.object({
  feed: z.enum(['for-you', 'following']),
  languages: z.array(onboardingLanguageSchema).min(1, 'Escolha pelo menos uma linguagem.').max(6),
  feedSettings: feedSettingsSchema.optional(),
  study: studySchema.optional(),
});
export type OnboardingPreferences = z.infer<typeof onboardingSchema>;

export function parseOnboarding(value: unknown): OnboardingPreferences | null {
  const result = onboardingSchema.safeParse(value);
  return result.success ? { ...result.data, languages: [...new Set(result.data.languages)] } : null;
}
