import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
import { ExploreContent } from './ExploreContent';

vi.mock('@/components/PlatformPageShell', () => ({
  PlatformPageShell: ({ children }: { children: ReactNode }) => <main>{children}</main>,
}));
vi.mock('@/components/WhoToFollow', () => ({ WhoToFollow: () => null }));

const user = { id: 'viewer', username: 'viewer', total_xp: 200 };
const request = vi.fn();
const result = (items: unknown[]) => Response.json({ items, nextCursor: null });

beforeEach(() => {
  vi.stubGlobal('fetch', request);
  vi.stubGlobal('scrollTo', vi.fn());
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockReturnValue({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })
  );
});

afterEach(() => {
  cleanup();
  request.mockReset();
  vi.unstubAllGlobals();
  window.history.replaceState(null, '', '/');
});

describe('Explore', () => {
  it('opens a tag, selects people with the keyboard and clears the search', async () => {
    request
      .mockResolvedValueOnce(result([{ tag: 'typescript', count: 1234 }]))
      .mockResolvedValueOnce(result([]))
      .mockResolvedValueOnce(
        result([{ id: 'ana', username: 'ana', display_name: 'Ana Ribeiro', avatar_url: null }])
      )
      .mockResolvedValueOnce(result([]));
    render(<ExploreContent user={user} initialQuery="" initialTab="posts" />);
    fireEvent.click(await screen.findByRole('button', { name: '#typescript, 1234 postagens' }));
    expect(await screen.findByRole('heading', { name: /Nada encontrado/ })).toBeVisible();
    const posts = screen.getByRole('tab', { name: 'Postagens' });
    fireEvent.keyDown(posts, { key: 'End' });
    const people = screen.getByRole('tab', { name: 'Pessoas' });
    expect(people).toHaveFocus();
    expect(screen.getByRole('tabpanel')).toHaveAccessibleName('Pessoas');
    expect(await screen.findByText('Ana Ribeiro')).toBeInTheDocument();
    expect(window.location.search).toBe('?q=%23typescript&tab=people');
    const input = screen.getByRole('searchbox');
    fireEvent.keyDown(input, { key: 'Escape' });
    expect(input).toHaveFocus();
    expect(input).toHaveValue('');
    expect(screen.queryByRole('tablist')).toBeNull();
    await waitFor(() => expect(window.location.search).toBe(''));
  });

  it('retries a failed people search without dropping the selected tab', async () => {
    request
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValueOnce(result([]));
    render(<ExploreContent user={user} initialQuery="@ana" initialTab="people" />);
    expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível');
    fireEvent.click(screen.getByRole('button', { name: 'Tentar novamente' }));
    expect(await screen.findByRole('status')).toHaveTextContent('Ninguém encontrado');
    expect(screen.getByRole('tab', { selected: true })).toHaveAccessibleName('Pessoas');
    expect(request.mock.calls[1][0]).toBe('/api/search?q=ana&type=users&limit=15');
  });
});
