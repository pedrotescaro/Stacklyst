import { act, cleanup, render, screen } from '@testing-library/react';
import { motionValue, type MotionValue } from 'framer-motion';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { phaseAt, SCENES, smooth, TOUR_SCREENS, tourAt } from './timeline';

const preferences = vi.hoisted(() => ({ reduced: false, inView: true }));
vi.mock('framer-motion', async (importOriginal) => ({
  ...(await importOriginal<typeof import('framer-motion')>()),
  useReducedMotion: () => preferences.reduced,
  useInView: () => preferences.inView,
}));
vi.mock('@/contexts/LanguageContext', async (importOriginal) => {
  const { translations } = await import('@/i18n/translations');
  return {
    ...(await importOriginal<typeof import('@/contexts/LanguageContext')>()),
    useLanguage: () => ({ t: translations.pt, isEnglish: false, language: 'pt' }),
  };
});
const shown = vi.hoisted(() => ({ clock: null as null | { get: () => number } }));
vi.mock('./DemoViewport', () => ({
  DemoViewport: (props: { scene: string; forward: boolean; clock: MotionValue<number> }) => {
    shown.clock = props.clock;
    return (
      <div data-testid="viewport" data-forward={props.forward}>
        {props.scene}
      </div>
    );
  },
}));
import ProductDemo from './ProductDemo';

/** Scroll position at which a scene is `share` of the way through. */
function positionOf(id: (typeof SCENES)[number]['id'], share: number) {
  const index = SCENES.findIndex((scene) => scene.id === id);
  const before = SCENES.slice(0, index).reduce((sum, scene) => sum + scene.screens, 0);
  return (before + SCENES[index].screens * share) / TOUR_SCREENS;
}

describe('product demo', () => {
  beforeEach(() => {
    preferences.reduced = false;
    preferences.inView = true;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
  });
  afterEach(cleanup);

  it('follows the scroll down and back up', () => {
    const progress = motionValue(0);
    render(<ProductDemo progress={progress} />);
    const viewport = () => screen.getByTestId('viewport');
    expect(viewport()).toHaveTextContent('feed');
    for (const id of ['trails', 'ranking', 'profile'] as const) {
      act(() => progress.set(positionOf(id, 0.5)));
      expect(viewport()).toHaveTextContent(id);
      expect(viewport()).toHaveAttribute('data-forward', 'true');
    }
    for (const id of ['ranking', 'trails', 'feed'] as const) {
      act(() => progress.set(positionOf(id, 0.5)));
      expect(viewport()).toHaveTextContent(id);
      expect(viewport()).toHaveAttribute('data-forward', 'false');
    }
  });

  it('only moves when the scroll moves', () => {
    vi.useFakeTimers();
    const progress = motionValue(positionOf('trails', 0.4));
    render(<ProductDemo progress={progress} />);
    const time = shown.clock!.get();
    expect(time).toBeGreaterThan(0);
    act(() => void vi.advanceTimersByTime(20_000));
    expect(shown.clock!.get()).toBe(time);
    expect(screen.getByTestId('viewport')).toHaveTextContent('trails');
    vi.useRealTimers();
  });

  it('has no controls and describes the screens in text', () => {
    render(<ProductDemo progress={motionValue(0)} />);
    expect(screen.queryAllByRole('button')).toHaveLength(0);
    expect(screen.queryAllByRole('tab')).toHaveLength(0);
    expect(screen.getByRole('group', { name: /Demonstração/ })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(SCENES.length);
  });

  it('shows every scene finished under reduced motion', () => {
    preferences.reduced = true;
    const progress = motionValue(0);
    render(<ProductDemo progress={progress} />);
    act(() => progress.set(positionOf('ranking', 0.1)));
    expect(screen.getByTestId('viewport')).toHaveTextContent('ranking');
    expect(shown.clock!.get()).toBe(SCENES[2].duration);
  });

  it('stops the sprites while it is off screen', () => {
    preferences.inView = false;
    render(<ProductDemo progress={motionValue(0)} />);
    expect(screen.getByRole('group')).toHaveAttribute('data-active', 'false');
  });

  it('gives each scene its share of the scroll', () => {
    expect(tourAt(0)).toEqual({ index: 0, times: [0, 0, 0, 0] });
    expect(tourAt(1)).toEqual({ index: 3, times: SCENES.map((scene) => scene.duration) });
    const { index, times } = tourAt(positionOf('trails', 0.45));
    expect(index).toBe(1);
    expect(times[0]).toBe(SCENES[0].duration);
    expect(times[1]).toBeCloseTo(SCENES[1].duration / 2);
    expect(times[2]).toBe(0);
    // Every scene stands finished for a moment before the next one.
    expect(tourAt(positionOf('trails', 0.95)).times[1]).toBe(SCENES[1].duration);
  });

  it('derives beats from the scene clock', () => {
    expect(phaseAt([1, 3, 5], 0)).toBe(0);
    expect(phaseAt([1, 3, 5], 3)).toBe(2);
    expect(phaseAt([1, 3, 5], 9)).toBe(3);
    expect(smooth(0, 1, 0.5)).toBe(0.5);
    expect(smooth(0, 1, 2)).toBe(1);
  });
});
