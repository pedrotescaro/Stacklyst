import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { JourneyOverview } from '../JourneyOverview';

const props = {
  title: 'Python do zero',
  description: 'Da primeira instrução a um projeto com dados e testes.',
  completedLessons: 3,
  totalLessons: 13,
};

it('says how many lessons are done and keeps the trail picker', () => {
  render(<JourneyOverview {...props} picker={<button type="button">Trocar de trilha</button>} />);
  expect(screen.getByRole('heading', { level: 1, name: 'Python do zero' })).toBeInTheDocument();
  expect(screen.getByRole('progressbar', { name: 'Lições concluídas' })).toHaveAttribute(
    'aria-valuenow',
    '3'
  );
  expect(screen.getByText('3 de 13 lições')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Trocar de trilha' })).toBeInTheDocument();
});

it('handles a trail with no lessons', () => {
  render(<JourneyOverview {...props} completedLessons={0} totalLessons={0} />);
  expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
  expect(screen.getByText('0 de 0 lições')).toBeInTheDocument();
});
