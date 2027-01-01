import type { Language } from '@prisma/client';

/** Languages the duel judge can run. */
export const DUEL_LANGUAGES: { id: Language; label: string }[] = [
  { id: 'TS', label: 'TypeScript' },
  { id: 'PYTHON', label: 'Python' },
  { id: 'JS', label: 'JavaScript' },
];

/** Difficulties are stored in Portuguese. */
export function difficultyLabel(difficulty: string, text: (pt: string, en: string) => string) {
  if (difficulty === 'Fácil') return text('Fácil', 'Easy');
  if (difficulty === 'Médio') return text('Médio', 'Medium');
  if (difficulty === 'Difícil') return text('Difícil', 'Hard');
  return difficulty;
}
