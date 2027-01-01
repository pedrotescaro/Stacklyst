import type { ComponentProps } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import SettingsPage from './page';
import { LanguageProvider } from '@/contexts/LanguageContext';

const getCurrentUser = vi.fn();
const playSoundPreview = vi.fn();

vi.mock('@/components/Sidebar', () => ({
  Sidebar: () => <aside data-testid="sidebar" />,
}));

vi.mock('@/lib/client/current-user', () => ({
  getCurrentUser: (...args: unknown[]) => getCurrentUser(...args),
  invalidateCurrentUser: vi.fn(),
}));

vi.mock('@/hooks/useSoundEffects', () => ({
  playSoundPreview: (...args: unknown[]) => playSoundPreview(...args),
}));

vi.mock('next/image', () => ({
  default: ({
    alt,
    unoptimized: _unoptimized,
    ...props
  }: ComponentProps<'img'> & { unoptimized?: boolean }) => {
    // eslint-disable-next-line @next/next/no-img-element -- image optimization is outside this page behavior test
    return <img alt={alt} {...props} />;
  },
}));

const user = {
  id: 'user-1',
  username: 'pedro',
  bio: '',
  institution: '',
  github_username: '',
  discord_username: '',
  banner_url: '',
  pronouns: '',
  birthday: null,
};

function renderSettings() {
  return render(
    <LanguageProvider>
      <SettingsPage />
    </LanguageProvider>
  );
}

describe('SettingsPage', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })
    );
    localStorage.clear();
    document.documentElement.lang = 'pt-BR';
    document.documentElement.removeAttribute('data-language');
    getCurrentUser.mockReset();
    getCurrentUser.mockResolvedValue(user);
    playSoundPreview.mockReset();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('does not render the site footer in settings', async () => {
    renderSettings();

    await screen.findByRole('heading', { name: 'Sua conta' });

    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
  });

  it('marks the Spotify tab with its logo, gray until the tab is selected', async () => {
    const interaction = userEvent.setup();
    renderSettings();

    await screen.findByRole('heading', { name: 'Sua conta' });
    const tab = screen.getByRole('button', { name: /Spotify/ });
    const logo = () => tab.querySelector('svg:has(path[fill="currentColor"])');

    expect(logo()).toHaveClass('text-dd-muted');
    await interaction.click(tab);
    expect(logo()).toHaveClass('text-[#1ED760]');
  });

  it('plays a confirmation preview for both sound transitions and persists the setting', async () => {
    const interaction = userEvent.setup();
    renderSettings();

    await screen.findByRole('heading', { name: 'Sua conta' });
    await interaction.click(screen.getByRole('button', { name: /Efeitos sonoros/ }));

    const toggle = screen.getByRole('button', { name: 'Ligado' });
    await interaction.click(toggle);

    expect(playSoundPreview).toHaveBeenLastCalledWith('notification');
    expect(localStorage.getItem('stacklyst-sound')).toBe('false');
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('status')).toHaveTextContent('estão desligados');

    await interaction.click(screen.getByRole('button', { name: 'Desligado' }));

    expect(playSoundPreview).toHaveBeenCalledTimes(2);
    expect(localStorage.getItem('stacklyst-sound')).toBe('true');
    expect(screen.getByRole('button', { name: 'Ligado' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('status')).toHaveTextContent('estão ligados');
  });

  it('switches the settings experience to English and persists the chosen language', async () => {
    const interaction = userEvent.setup();
    renderSettings();

    await screen.findByRole('heading', { name: 'Sua conta' });
    await interaction.click(screen.getByRole('button', { name: /Idioma/ }));
    await interaction.click(screen.getByRole('radio', { name: /English/ }));

    expect(await screen.findByRole('heading', { name: 'Language' })).toBeVisible();
    expect(screen.getByPlaceholderText('Search settings')).toBeVisible();
    expect(document.documentElement.lang).toBe('en');
    expect(document.documentElement.dataset.language).toBe('en');
    expect(localStorage.getItem('site-language')).toBe('en');
  });

  it('keeps what was typed while another tab is open', async () => {
    renderSettings();
    const bio = await screen.findByLabelText('Bio');
    await userEvent.type(bio, 'Oi');
    await userEvent.click(screen.getByRole('button', { name: /Idioma/ }));
    await userEvent.click(screen.getByRole('button', { name: /Sua conta/ }));
    expect(screen.getByLabelText('Bio')).toHaveValue('Oi');
  });

  it('only renames after the person confirms', async () => {
    const fetchMock = vi.fn(async (_url: string, _init?: RequestInit) =>
      Response.json({ username: 'pedro-dev' })
    );
    vi.stubGlobal('fetch', fetchMock);
    renderSettings();
    await userEvent.type(await screen.findByLabelText('Nome de usuário'), '-dev');
    await userEvent.click(screen.getByRole('button', { name: 'Salvar alterações' }));
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }));
    const updates = () => fetchMock.mock.calls.filter(([url]) => url === '/api/profile/update');
    expect(updates()).toHaveLength(0);

    await userEvent.click(screen.getByRole('button', { name: 'Salvar alterações' }));
    await userEvent.click(screen.getByRole('button', { name: 'Mudar nome' }));
    expect(await screen.findByText('Perfil atualizado com sucesso!')).toBeInTheDocument();
    expect(JSON.parse(updates()[0][1]?.body as string)).toMatchObject({ username: 'pedro-dev' });
  });

  it('says when the cover upload fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => Response.json({ error: 'Imagem grande demais.' }, { status: 413 }))
    );
    renderSettings();
    await userEvent.upload(
      await screen.findByLabelText('Escolher imagem'),
      new File(['x'], 'capa.png', { type: 'image/png' })
    );
    expect(await screen.findByRole('alert')).toHaveTextContent('Imagem grande demais.');
  });

  it('never offers an empty form when the account did not load', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    getCurrentUser.mockRejectedValue(new Error('offline'));
    renderSettings();
    const retry = await screen.findByRole('button', { name: 'Tentar de novo' });
    expect(screen.queryByLabelText('Nome de usuário')).not.toBeInTheDocument();
    getCurrentUser.mockResolvedValue(user);
    await userEvent.click(retry);
    expect(await screen.findByLabelText('Nome de usuário')).toHaveValue('pedro');
  });
});
