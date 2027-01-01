import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { DEFAULT_AVATAR } from '@/lib/mundinho/types';
import { AdventureHome, type AdventureHomeProps } from './AdventureHome';

const handlers = {
  onLanguage: vi.fn(),
  onCourse: vi.fn(),
  onOpen: vi.fn(),
  onCheckin: vi.fn(),
  onMission: vi.fn(),
  onEnade: vi.fn(),
};
const props: AdventureHomeProps = {
  language: 'JS',
  courses: [
    { language: 'PYTHON', completed: 0, total: 13 },
    { language: 'JS', completed: 2, total: 13 },
  ],
  avatar: DEFAULT_AVATAR,
  coins: 120,
  level: { level: 4, current: 370, needed: 400 },
  checkin: { cycle: 2, claimed: false, streak: 5 },
  missions: [
    { id: 'answers', name: 'Acerte 5', progress: 5, target: 5, reward: 15, claimed: false },
    { id: 'battle', name: 'Vença 1', progress: 0, target: 1, reward: 20, claimed: false },
  ],
  ...handlers,
};

it('starts with the course in progress and leaves the ENADE for last', async () => {
  render(<AdventureHome {...props} />);
  expect(screen.getByRole('heading', { name: /Continue em\s*JavaScript/ })).toBeInTheDocument();
  const buttons = screen.getAllByRole('button');
  expect(buttons.at(-1)).toHaveAccessibleName(/Simulados do ENADE/);
  await userEvent.click(screen.getByRole('button', { name: /^Continuar/ }));
  expect(handlers.onCourse).toHaveBeenCalledWith('JS');
});

it('claims the check-in and only the missions that are ready', async () => {
  render(<AdventureHome {...props} />);
  await userEvent.click(screen.getByRole('button', { name: /Fazer check-in/ }));
  expect(handlers.onCheckin).toHaveBeenCalledOnce();
  const claims = screen.getAllByRole('button', { name: /Resgatar/ });
  expect(claims).toHaveLength(1);
  await userEvent.click(claims[0]!);
  expect(handlers.onMission).toHaveBeenCalledWith('answers');
});
