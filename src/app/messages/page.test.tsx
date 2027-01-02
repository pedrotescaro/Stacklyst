import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import MessagesPage from './page';

const router = { replace: vi.fn() };
const channel = {
  on: vi.fn().mockReturnThis(),
  subscribe: vi.fn().mockReturnThis(),
  send: vi.fn(),
};
const playSound = vi.fn();
const visitor = { id: 'viewer', username: 'caio' };
const ana = { id: 'ana', username: 'anacodes', name: 'Ana Ribeiro', avatar_url: null };

vi.mock('next/navigation', () => ({
  useRouter: () => router,
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock('@/components/Sidebar', () => ({ Sidebar: () => null }));
vi.mock('@/components/AuthorAvatar', () => ({ AuthorAvatar: () => null }));
vi.mock('@/lib/client/current-user', () => ({ getCurrentUser: async () => visitor }));
vi.mock('@/hooks/useSoundEffects', () => ({ useSoundEffects: () => ({ playSound }) }));
vi.mock('@/lib/supabase/client', () => ({
  createClient: () => ({ channel: () => channel, removeChannel: vi.fn() }),
}));

function start(hasChats: boolean) {
  const chat = {
    partner: ana,
    partnerId: ana.id,
    lastMessage: 'Tudo certo?',
    lastMessageTime: '2026-11-12T19:30:00Z',
    lastSenderId: ana.id,
    lastMessageId: 'history',
  };
  const history = {
    id: 'history',
    sender_id: ana.id,
    receiver_id: visitor.id,
    content: 'Tudo certo?',
    created_at: chat.lastMessageTime,
  };
  const fetcher = vi.fn(async (path: string, opts?: RequestInit) => {
    if (path === '/api/messages/chats') return Response.json(hasChats ? [chat] : []);
    if (path === '/api/messages/settings')
      return Response.json({ showOnline: true, messages: 'mutual', groups: 'mutual' });
    if (path === '/api/users/search?q=') return Response.json([ana]);
    if (path === '/api/messages?receiver_id=ana') return Response.json([history]);
    if (path === '/api/messages/access?partner=ana')
      return Response.json({ online: true, canSend: true });
    if (path === '/api/messages' && opts?.method === 'POST')
      return Response.json({
        ...history,
        id: 'new',
        sender_id: visitor.id,
        ...JSON.parse(String(opts.body)),
      });
    return Response.json({});
  });
  vi.stubGlobal('fetch', fetcher);
  render(<MessagesPage />);
  return fetcher;
}

const scroll = vi.fn();
const originalScroll = HTMLElement.prototype.scrollIntoView;
beforeEach(() => {
  HTMLElement.prototype.scrollIntoView = scroll;
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
  }));
});
afterEach(() => {
  cleanup();
  HTMLElement.prototype.scrollIntoView = originalScroll;
  vi.unstubAllGlobals();
});

describe('Messages', () => {
  it('keeps one empty-state action and returns focus when the picker is dismissed', async () => {
    start(false);
    const trigger = await screen.findByRole('button', { name: 'Iniciar nova conversa' });
    expect(screen.queryByTitle('Novo Chat')).not.toBeInTheDocument();
    trigger.focus();
    fireEvent.click(trigger);
    const dialog = await screen.findByRole('dialog', { name: 'Iniciar conversa' });
    expect(within(dialog).getByRole('textbox')).toHaveFocus();
    await within(dialog).findByText('@anacodes');
    fireEvent.keyDown(within(dialog).getByRole('textbox'), { key: 'Escape' });
    expect(trigger).toHaveFocus();
  });

  it('retains the privacy selection and backs out one level at a time', async () => {
    const fetcher = start(false);
    await screen.findByRole('button', { name: 'Iniciar nova conversa' });
    const trigger = screen.getByRole('button', { name: 'Configurações do bate-papo' });
    trigger.focus();
    fireEvent.click(trigger);
    const control = await screen.findByRole('button', { name: /Quem pode me enviar mensagens/ });
    fireEvent.click(control);
    const mutual = screen.getByRole('button', { name: 'Seguidores mútuos', pressed: true });
    expect(mutual).toHaveFocus();
    fireEvent.keyDown(mutual, { key: 'Escape' });
    const dialog = screen.getByRole('dialog', { name: 'Conversas' });
    expect(within(dialog).getByRole('switch')).toHaveAttribute('aria-checked', 'true');
    fireEvent.keyDown(dialog, { key: 'Escape' });
    expect(trigger).toHaveFocus();
    expect(fetcher.mock.calls.some(([, init]) => init?.method === 'PATCH')).toBe(false);
  });

  it('posts a new message to the active partner without duplicating history', async () => {
    const fetcher = start(true);
    fireEvent.click(await screen.findByText('Tudo certo?'));
    await screen.findByText('Online agora');
    await waitFor(() => expect(screen.getAllByText('Tudo certo?')).toHaveLength(2));
    expect(scroll).toHaveBeenLastCalledWith({ behavior: 'instant' });
    const input = screen.getByPlaceholderText('Enviar uma mensagem...');
    fireEvent.change(input, { target: { value: 'Agora sim!' } });
    fireEvent.click(screen.getByRole('button', { name: 'Enviar mensagem' }));
    await waitFor(() => expect(input).toHaveValue(''));
    expect(fetcher).toHaveBeenCalledWith(
      '/api/messages',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ receiver_id: 'ana', content: 'Agora sim!', image_url: '' }),
      })
    );
    expect(screen.getAllByText('Tudo certo?')).toHaveLength(1);
    expect(playSound).toHaveBeenCalledWith('send_dm');
    expect(scroll).toHaveBeenLastCalledWith({ behavior: 'smooth' });
  });
});
