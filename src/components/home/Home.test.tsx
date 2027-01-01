import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const state = vi.hoisted(() => ({
  english: false,
  still: true,
  online: null as null | { activeCount: number },
}));
vi.mock('./useStill', () => ({ useStill: () => state.still }));
vi.mock('@/i18n/useLocalizedText', () => ({
  useLocalizedText: () => ({
    isEnglish: state.english,
    text: (pt: string, en: string) => (state.english ? en : pt),
  }),
}));
vi.mock('@/hooks/usePlatformPresence', () => ({
  usePlatformPresence: () => ({ summary: state.online }),
}));
vi.mock('@/components/LanguageToggle', () => ({ default: () => null }));

import { HomeNav } from './Chrome';
import { Duel } from './Duel';
import { Feed } from './Feed';
import { Journey } from './Journey';
import { Quiz } from './Quiz';

describe('landing page', () => {
  beforeEach(() => {
    state.english = false;
    state.still = true;
    state.online = null;
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      }
    );
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('explains every quiz answer, right or wrong', () => {
    render(<Quiz />);
    const feedback = screen.getByRole('status');
    fireEvent.click(screen.getByRole('button', { name: '73' }));
    expect(feedback).toHaveTextContent('Seria 73 se fossem textos');
    const right = screen.getByRole('button', { name: '10' });
    fireEvent.click(right);
    expect(feedback).toHaveTextContent('Isso! 7 + 3 dá 10');
    expect(right).toHaveAttribute('aria-pressed', 'true');
  });

  it('runs the snippet and toggles a like in the sample feed', () => {
    render(<Feed />);
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
    fireEvent.click(screen.getByRole('button', { name: 'Executar' }));
    expect(screen.getByRole('status')).toHaveTextContent('Olá, Stacklyst!');
    const like = screen.getByRole('button', { name: 'Curtir o post de Leo Loop' });
    fireEvent.click(like);
    expect(like).toHaveTextContent('13');
    fireEvent.click(like);
    expect(like).toHaveTextContent('12');
  });

  it('mentions who is online only when there is a real number', () => {
    const { rerender } = render(<Feed />);
    expect(screen.queryByText(/online/)).toBeNull();
    state.online = { activeCount: 0 };
    rerender(<Feed />);
    expect(screen.queryByText(/online/)).toBeNull();
    state.online = { activeCount: 1234 };
    rerender(<Feed />);
    expect(screen.getByText('1.234 online agora')).toBeInTheDocument();
  });

  it('sends visitors to sign up and members to their feed', () => {
    const { rerender } = render(<HomeNav initialUser={null} />);
    expect(screen.getByRole('link', { name: 'Entrar' })).toHaveAttribute('href', '/login');
    expect(screen.getByRole('link', { name: 'Criar conta' })).toHaveAttribute('href', '/register');
    rerender(<HomeNav initialUser={{ id: 'member' }} />);
    expect(screen.getByRole('link', { name: /Ir para o feed/ })).toHaveAttribute('href', '/feed');
    expect(screen.queryByRole('link', { name: 'Criar conta' })).toBeNull();
  });

  it('shows the opening and the finished trail side by side without motion', () => {
    render(<Journey initialUser={null} ready />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Escreva código.');
    const trail = screen.getByRole('heading', { level: 2 }).parentElement!;
    expect(within(trail).getByText('90')).toBeInTheDocument();
  });

  it('keeps one pinned scene, starting at the hero, when motion is on', () => {
    state.still = false;
    render(<Journey initialUser={null} ready />);
    expect(screen.getAllByRole('list', { name: 'Etapas de uma trilha' })).toHaveLength(1);
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('states the duel result in words, in both languages', () => {
    const { unmount } = render(<Duel />);
    expect(screen.getByText(/Leo vence/)).toHaveAttribute('data-on', 'true');
    unmount();
    state.english = true;
    render(<Duel />);
    expect(screen.getByText(/Leo wins/)).toBeInTheDocument();
  });
});
