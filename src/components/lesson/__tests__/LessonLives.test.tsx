import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { LessonLives } from '../LessonLives';

it('reads the lives aloud and reacts only when one is lost', () => {
  const { rerender } = render(<LessonLives lives={3} maxLives={3} />);
  expect(screen.getByRole('img', { name: '3 de 3 vidas restantes' })).toBeInTheDocument();
  expect(screen.queryByText('−1')).not.toBeInTheDocument();

  rerender(<LessonLives lives={2} maxLives={3} />);
  expect(screen.getByRole('img', { name: '2 de 3 vidas restantes' })).toBeInTheDocument();
  expect(screen.getByText('−1')).toBeInTheDocument();

  rerender(<LessonLives lives={1} maxLives={3} />);
  expect(screen.getByRole('img')).toHaveAttribute('data-state', 'last');
  rerender(<LessonLives lives={0} maxLives={3} />);
  expect(screen.getByRole('img')).toHaveAttribute('data-state', 'empty');
});
