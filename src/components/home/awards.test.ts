import { expect, it, vi } from 'vitest';

vi.mock('server-only', () => ({}));

import { buildCredentialCatalog, firstLessonGoal } from '@/lib/credentials/catalog';
import { SAMPLE_AWARDS } from './awards';

it('only shows achievements that people can really earn', () => {
  const { goals, lessons } = buildCredentialCatalog();
  const real = [
    ...goals.map(({ definition }) => definition),
    { ...firstLessonGoal(lessons, new Set()).definition, language: 'JAVA' },
  ];
  for (const { language, kind, title } of SAMPLE_AWARDS) {
    expect(
      real.some(
        (item) => item.language === language && item.kind === kind && item.title === title[0]
      ),
      title[0]
    ).toBe(true);
  }
});
