import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';

const mocks = vi.hoisted(() => ({ fetch: vi.fn() }));
vi.mock('@/contexts/LanguageContext', () => ({ useLanguage: () => ({ isEnglish: false }) }));

import { Onboarding } from './Onboarding';
import type { Answers, Course, Language } from './flow';

const course = (language: string): Course => ({
  firstLessonId: `learn-${language}-first-output`,
  lessons: 13,
  minutes: 117,
});
const courses = {
  JS: course('js'),
  TS: course('ts'),
  PYTHON: course('python'),
  RUST: course('rust'),
  GO: course('go'),
  JAVA: course('java'),
} satisfies Record<Language, Course>;
const open = (props: Partial<React.ComponentProps<typeof Onboarding>> = {}) =>
  render(
    <Onboarding
      userId="u1"
      username="dev"
      saved={null}
      courses={courses}
      learners={null}
      {...props}
    />
  );
const draft: Answers = {
  step: 'play',
  goal: 'job',
  level: 'zero',
  languages: ['PYTHON', 'JS'],
  minutes: 15,
  days: [1, 2, 3],
  blockers: ['forget'],
  solved: true,
};
const KEY = 'stacklyst-onboarding:u1';
const press = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  window.history.replaceState(null, '');
  Element.prototype.scrollTo = vi.fn() as never;
  vi.stubGlobal('fetch', mocks.fetch);
  vi.stubGlobal('matchMedia', () => ({
    matches: true,
    addEventListener() {},
    removeEventListener() {},
  }));
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    }
  );
});

describe('Onboarding', () => {
  it('asks one question at a time and waits for an answer', async () => {
    open();
    expect(screen.getByRole('link', { name: 'Pular' })).toHaveAttribute('href', '/feed');
    press('Bora');
    await screen.findByRole('radiogroup', { name: 'Motivo' });
    expect(screen.getByRole('button', { name: 'Continuar' })).toBeDisabled();
    fireEvent.click(screen.getByRole('radio', { name: 'Trabalhar na área' }));
    press('Continuar');
    await screen.findByRole('radiogroup', { name: 'Nível' });
    expect(JSON.parse(localStorage.getItem(KEY)!)).toMatchObject({ step: 'level', goal: 'job' });
  });
  it('picks up where the person stopped and saves every answer', async () => {
    localStorage.setItem(KEY, JSON.stringify(draft));
    mocks.fetch.mockResolvedValue(new Response('{}', { status: 200 }));
    open({ saved: { feed: 'following', languages: ['TS'] } });
    press('Prefiro só tocar');
    expect(await screen.findByRole('link', { name: 'Fazer a primeira lição' })).toHaveAttribute(
      'href',
      '/lesson/learn-python-first-output?returnTo=%2Ftrails%3Flanguage%3DPYTHON'
    );
    expect(JSON.parse(mocks.fetch.mock.calls[0][1].body)).toEqual({
      feed: 'following',
      languages: ['PYTHON', 'JS'],
      study: { goal: 'job', level: 'zero', blockers: ['forget'], minutes: 15, days: [1, 2, 3] },
    });
    expect(localStorage.getItem(KEY)).toBeNull();
  });
  it('goes back to the resumed question, not to the first screen', async () => {
    localStorage.setItem(KEY, JSON.stringify({ ...draft, step: 'pace' }));
    open();
    press('Continuar');
    await screen.findByRole('group', { name: 'O que trava' });
    press('Voltar');
    await screen.findByText('1 de 3 · Você');
    expect(JSON.parse(localStorage.getItem(KEY)!).step).toBe('pace');
  });
  it('keeps the answers and offers another try when saving fails', async () => {
    localStorage.setItem(KEY, JSON.stringify(draft));
    mocks.fetch.mockRejectedValueOnce(new Error('network'));
    open();
    press('Prefiro só tocar');
    await screen.findByRole('alert');
    expect(JSON.parse(localStorage.getItem(KEY)!)).toMatchObject({ languages: ['PYTHON', 'JS'] });
    mocks.fetch.mockResolvedValue(new Response('{}', { status: 200 }));
    press('Tentar de novo');
    await screen.findByRole('link', { name: 'Ir pro feed' });
    expect(mocks.fetch).toHaveBeenCalledTimes(2);
  });
  it('lets a wrong answer be corrected before showing the plan', async () => {
    localStorage.setItem(KEY, JSON.stringify({ ...draft, step: 'challenge', solved: false }));
    open({ learners: 1234 });
    press('205');
    expect(screen.getByText(/Seria 205/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ver meu plano' })).toBeDisabled();
    press('25');
    press('Ver meu plano');
    await waitFor(() => expect(screen.getByText('Trilha de Python')).toBeInTheDocument());
    expect(screen.getByText(/Toda lição pede/)).toBeInTheDocument();
    expect(screen.getByText('1.234 pessoas já ganharam XP estudando aqui.')).toBeInTheDocument();
  });
});
