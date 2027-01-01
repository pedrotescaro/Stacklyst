import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { MyStudies } from '../MyStudies';

it('lists the started languages and leads back to the one with most XP', () => {
  render(
    <MyStudies
      trails={[
        { language: 'JS', xp: 1490 },
        { language: 'PYTHON', xp: 120 },
        { language: 'RUST', xp: 0, level: 1 },
      ]}
    />
  );
  expect(screen.getAllByRole('listitem')).toHaveLength(2);
  const bar = screen.getByRole('progressbar', { name: /JavaScript, nível 4/ });
  expect(bar).toHaveAttribute('aria-valuenow', '1490');
  expect(bar).toHaveAttribute('aria-valuemax', '1500');
  expect(screen.getByRole('link', { name: 'Continuar estudando' })).toHaveAttribute(
    'href',
    '/trails?resume=1&language=JS'
  );
});

it('invites to choose a trail when nothing was started', () => {
  render(<MyStudies trails={[]} />);
  expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Escolher uma trilha' })).toHaveAttribute(
    'href',
    '/trails'
  );
});
