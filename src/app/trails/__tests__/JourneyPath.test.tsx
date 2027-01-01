import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { motionValue } from 'framer-motion';
import { describe, expect, it, vi } from 'vitest';
import { JourneyPath, type JourneyStop } from '../JourneyPath';
import { hopAt } from '../JourneyRobot';

vi.stubGlobal(
  'IntersectionObserver',
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
);

const stop = (id: string, state: JourneyStop['state'], extra = {}): JourneyStop => ({
  id,
  title: `Lição ${id}`,
  kind: 'lesson',
  state,
  exercises: 2,
  completedExercises: state === 'done' ? 2 : 0,
  href: state === 'locked' ? undefined : `/lesson/${id}`,
  ...extra,
});
const units = [
  { title: 'Primeiros programas', stops: [stop('a', 'done'), stop('b', 'current')] },
  { title: 'Decisões', stops: [stop('c', 'locked', { missing: ['Lição b'] })] },
];

describe('JourneyPath', () => {
  it('opens only the unit of the robot and links the lesson to do now', async () => {
    const onOpen = vi.fn((_id: string) => {});
    render(
      <JourneyPath
        units={units}
        pathId="js"
        robotAt="b"
        robotProgress={motionValue(1)}
        onOpen={onOpen}
      />
    );
    expect(screen.getByRole('button', { name: /Primeiros programas/ })).toHaveAttribute(
      'aria-expanded',
      'true'
    );
    expect(screen.getByRole('button', { name: /Decisões/ })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
    expect(screen.getByText('Você está aqui')).toBeInTheDocument();
    const next = screen.getByRole('link', { name: 'Lição b: começar' });
    expect(next).toHaveAttribute('href', '/lesson/b');
    next.addEventListener('click', (event) => event.preventDefault());
    await userEvent.click(next);
    expect(onOpen).toHaveBeenCalledWith('b');
  });

  it('explains what is missing when a locked lesson is pressed', async () => {
    render(<JourneyPath units={units} pathId="js" robotAt="b" robotProgress={motionValue(1)} />);
    await userEvent.click(screen.getByRole('button', { name: /Decisões/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Lição c: bloqueada' }));
    expect(screen.getByText('Essa ainda não!')).toBeInTheDocument();
    expect(screen.getByText(/Termine primeiro:/)).toHaveTextContent('Termine primeiro: Lição b.');
  });
});

describe('hopAt', () => {
  const points = [
    { x: 0, y: 0 },
    { x: 0, y: 100 },
    { x: 40, y: 200 },
  ];
  it('lands on every block and jumps above the straight line between them', () => {
    expect(hopAt(points, 0)).toMatchObject(points[0]!);
    expect(hopAt(points, 0.5)).toMatchObject(points[1]!);
    expect(hopAt(points, 1)).toMatchObject(points[2]!);
    expect(hopAt(points, 0.25).y).toBeLessThan(50);
  });
  it('stays put with nowhere to go', () => {
    expect(hopAt([{ x: 5, y: 6 }], 0.4)).toEqual({ x: 5, y: 6, squash: 0 });
    expect(hopAt([], 0.4)).toEqual({ x: 0, y: 0, squash: 0 });
  });
});
