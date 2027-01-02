import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { EventsContent } from './EventsContent';
import type { EventItem } from './EventsContent';

vi.mock('@/components/PlatformPageShell', () => ({
  PlatformPageShell: ({ children }: { children: React.ReactNode }) => <main>{children}</main>,
  PlatformPageHeader: ({
    title,
    description,
    actions,
  }: {
    title: string;
    description?: string;
    actions?: React.ReactNode;
  }) => (
    <header>
      <h1>{title}</h1>
      <p>{description}</p>
      {actions}
    </header>
  ),
}));

const events: EventItem[] = [
  {
    id: 'hackathon-1',
    slug: 'hackathon-1',
    title: 'Hackathon Front-end',
    description: 'Construa uma experiência acessível em equipe.',
    type: 'HACKATHON',
    status: 'UPCOMING',
    banner_url: null,
    min_level: 1,
    max_participants: 100,
    xp_reward: 500,
    start_date: '2026-09-12T12:00:00.000Z',
    end_date: '2026-09-13T12:00:00.000Z',
    creator: { username: 'stacklyst' },
    company: { name: 'Acme', is_verified: true },
    _count: { participants: 24 },
  },
  {
    id: 'championship-1',
    slug: 'championship-1',
    title: 'Campeonato de Algoritmos',
    description: 'Resolva problemas progressivos contra o tempo.',
    type: 'CHAMPIONSHIP',
    status: 'UPCOMING',
    banner_url: null,
    min_level: 2,
    max_participants: null,
    xp_reward: 350,
    start_date: '2026-09-20T12:00:00.000Z',
    end_date: '2026-09-20T18:00:00.000Z',
    creator: { username: 'stacklyst' },
    company: null,
    _count: { participants: 16 },
  },
  {
    id: 'challenge-1',
    slug: 'challenge-1',
    title: 'Desafio ao vivo de TypeScript',
    description: 'Implemente uma solução acompanhando a transmissão.',
    type: 'CHALLENGE',
    status: 'ONGOING',
    banner_url: null,
    min_level: 1,
    max_participants: 50,
    xp_reward: 250,
    start_date: '2026-09-08T12:00:00.000Z',
    end_date: '2026-09-08T14:00:00.000Z',
    creator: { username: 'stacklyst' },
    company: null,
    _count: { participants: 31 },
  },
];

function eventsResponse(body: unknown, ok = true) {
  return {
    ok,
    json: vi.fn().mockResolvedValue(body),
  } as unknown as Response;
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('EventsContent', () => {
  it('shows the complete schedule, time zone, duration, entry requirement and an explicit cancellation action', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(eventsResponse([{ ...events[0], is_joined: true }]))
    );
    render(<EventsContent user={{ id: 'member-1', role: 'MEMBER' }} />);
    const card = (await screen.findByRole('heading', { name: events[0].title })).closest(
      'article'
    )!;
    expect(within(card).getByText('Horário de Brasília (UTC−3)')).toBeVisible();
    expect(within(card).getByText('Duração: 1 dia')).toBeVisible();
    expect(within(card).getByText('Nível 1 ou superior')).toBeVisible();
    expect(card.querySelector('time[datetime="2026-09-12T12:00:00.000Z"]')).toHaveTextContent(
      '09:00'
    );
    expect(card.querySelector('time[datetime="2026-09-13T12:00:00.000Z"]')).toHaveTextContent(
      '09:00'
    );
    expect(within(card).getByRole('button', { name: 'Cancelar inscrição' })).toBeVisible();
  });

  it('names the creation dialog, labels the form controls, and supports Escape dismissal', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(eventsResponse([])));
    render(<EventsContent user={{ id: 'member-1', role: 'MEMBER' }} />);
    const trigger = screen.getByRole('button', { name: 'Criar Evento' });
    await user.click(trigger);
    const dialog = screen.getByRole('dialog', { name: 'Criar Novo Evento' });
    expect(dialog).toHaveFocus();
    expect(within(dialog).getByLabelText('Título do Evento *')).toBeVisible();
    expect(within(dialog).getByLabelText('Início *')).toHaveAttribute('type', 'datetime-local');
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it('keeps the event list visible when a registration fails because an event has closed', async () => {
    const user = userEvent.setup();
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValueOnce(eventsResponse([events[0]]))
        .mockResolvedValueOnce(
          eventsResponse({ error: 'EVENT_CLOSED', message: 'Este evento já foi encerrado.' }, false)
        )
        .mockResolvedValueOnce(eventsResponse([{ ...events[0], status: 'COMPLETED' }]))
    );
    render(<EventsContent user={{ id: 'member-1', role: 'MEMBER' }} />);
    await screen.findByRole('heading', { name: events[0].title });
    await user.click(screen.getByRole('button', { name: 'Inscrever-se no evento' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Este evento já foi encerrado.');
    expect(await screen.findByText('Evento encerrado')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: events[0].title })).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'Falha ao carregar os eventos' })
    ).not.toBeInTheDocument();
    expect(screen.queryByText('EVENT_CLOSED')).not.toBeInTheDocument();
  });
  it('keeps the list on screen when the refresh after a registration fails', async () => {
    const user = userEvent.setup();
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValueOnce(eventsResponse([events[0]]))
        .mockResolvedValueOnce(eventsResponse({ success: true }))
        .mockResolvedValueOnce(eventsResponse({}, false))
    );
    render(<EventsContent user={{ id: 'member-1', role: 'MEMBER' }} />);
    await user.click(await screen.findByRole('button', { name: 'Inscrever-se no evento' }));
    expect(await screen.findByRole('button', { name: 'Cancelar inscrição' })).toBeVisible();
    expect(screen.getByText('Você está inscrito')).toBeVisible();
    expect(
      screen.queryByRole('heading', { name: 'Falha ao carregar os eventos' })
    ).not.toBeInTheDocument();
  });
  it('asks before deleting an event, and keeps it when the deletion fails', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
      if (init?.method === 'DELETE') return eventsResponse({ error: 'Sem permissão.' }, false);
      if (url.endsWith('/challenges')) return eventsResponse({ challenges: [] });
      if (url === '/api/events') return eventsResponse([events[0]]);
      return eventsResponse({ ...events[0], participants: [] });
    });
    vi.stubGlobal('fetch', fetchMock);
    const deletions = () =>
      fetchMock.mock.calls.filter(([, init]) => init?.method === 'DELETE').length;
    render(<EventsContent user={{ id: 'admin-1', role: 'ADMIN' }} />);
    await user.click(await screen.findByRole('button', { name: /Ver detalhes/ }));
    const dialog = within(await screen.findByRole('dialog', { name: 'Detalhes do evento' }));

    await user.click(await dialog.findByRole('button', { name: 'Excluir evento' }));
    expect(deletions()).toBe(0);
    expect(dialog.getByRole('button', { name: 'Manter evento' })).toHaveFocus();
    await user.click(dialog.getByRole('button', { name: 'Manter evento' }));
    expect(deletions()).toBe(0);

    await user.click(dialog.getByRole('button', { name: 'Excluir evento' }));
    await user.click(dialog.getByRole('button', { name: 'Excluir' }));
    expect(await dialog.findByRole('alert')).toBeVisible();
    expect(deletions()).toBe(1);
    expect(dialog.getByRole('button', { name: 'Excluir evento' })).toBeVisible();
    expect(screen.getByRole('article')).toBeInTheDocument();
  });
  it('puts live events before the upcoming ones', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(eventsResponse(events)));
    render(<EventsContent user={{ id: 'member-1', role: 'MEMBER' }} />);
    await screen.findByText('3 eventos encontrados');
    expect(screen.getAllByRole('heading', { level: 2 }).map((item) => item.textContent)).toEqual([
      'Acontecendo agora',
      'Próximos',
    ]);
    expect(screen.getAllByRole('article')[0]).toHaveTextContent(events[2].title);
  });
  it('does not offer registration or cancellation on completed events', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(eventsResponse([{ ...events[0], status: 'COMPLETED', is_joined: true }]))
    );
    render(<EventsContent user={{ id: 'member-1', role: 'MEMBER' }} />);
    expect(await screen.findByText('Evento encerrado')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Cancelar inscrição/ })).not.toBeInTheDocument();
  });
  it('filtra eventos por uma ou mais categorias e restaura os resultados ao limpar', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(eventsResponse(events)));

    render(<EventsContent user={{ id: 'member-1', role: 'MEMBER' }} />);

    expect(screen.getByLabelText('Carregando eventos disponíveis')).toHaveAttribute(
      'aria-busy',
      'true'
    );
    await screen.findByText('3 eventos encontrados');

    const typeGroup = screen.getByRole('group', { name: 'Tipo de evento' });
    const hackathonFilter = within(typeGroup).getByRole('checkbox', { name: 'Hackathon' });
    const championshipFilter = within(typeGroup).getByRole('checkbox', { name: 'Campeonato' });
    const workshopFilter = within(typeGroup).getByRole('checkbox', { name: 'Workshop' });

    await user.click(hackathonFilter);
    expect(screen.getByText('1 evento encontrado')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Hackathon Front-end' })).toBeVisible();
    expect(screen.queryByRole('heading', { name: 'Campeonato de Algoritmos' })).toBeNull();

    await user.click(championshipFilter);
    expect(screen.getByText('2 eventos encontrados')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Campeonato de Algoritmos' })).toBeVisible();

    await user.click(hackathonFilter);
    await user.click(championshipFilter);
    await user.click(workshopFilter);

    expect(screen.getByText('0 eventos encontrados')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Nenhum evento combina com os filtros' })
    ).toBeVisible();

    await user.click(screen.getByRole('button', { name: 'Limpar' }));

    await waitFor(() => expect(screen.getByText('3 eventos encontrados')).toBeInTheDocument());
    expect(workshopFilter).not.toBeChecked();
    expect(screen.getByRole('heading', { name: 'Hackathon Front-end' })).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Campeonato de Algoritmos' })).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Desafio ao vivo de TypeScript' })).toBeVisible();
  });

  it('apresenta erro de carregamento e permite tentar novamente', async () => {
    const user = userEvent.setup();
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(eventsResponse({ message: 'indisponível' }, false))
      .mockResolvedValueOnce(eventsResponse([events[0]]));
    vi.stubGlobal('fetch', fetchMock);

    render(<EventsContent user={{ id: 'member-1', role: 'MEMBER' }} />);

    expect(
      await screen.findByRole('heading', { name: 'Falha ao carregar os eventos' })
    ).toBeVisible();

    await user.click(screen.getByRole('button', { name: 'Tentar novamente' }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    expect(await screen.findByText('1 evento encontrado')).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Hackathon Front-end' })).toBeVisible();
  });

  it('permite abrir o modal de criação de evento e realizar inscrição', async () => {
    const user = userEvent.setup();
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(eventsResponse(events)) // Initial load
      .mockResolvedValueOnce(eventsResponse({ success: true, participant: { id: 'p1' } })) // Participate
      .mockResolvedValueOnce(eventsResponse([{ ...events[0], is_joined: true }])); // Reload after join

    vi.stubGlobal('fetch', fetchMock);

    render(<EventsContent user={{ id: 'member-1', role: 'ADMIN', username: 'pedro' }} />);

    await screen.findByText('3 eventos encontrados');

    // Test opening the Create Event Modal
    const createBtn = screen.getByRole('button', { name: /Criar Evento/ });
    expect(createBtn).toBeVisible();
    await user.click(createBtn);

    // The modal fades in from opacity 0; wait for the animation instead of racing it.
    await waitFor(() => expect(screen.getByText('Criar Novo Evento')).toBeVisible());
    expect(screen.getByPlaceholderText(/Hackathon de Inteligência Artificial/)).toBeVisible();

    // Close the modal
    const cancelBtn = screen.getByRole('button', { name: 'Cancelar' });
    await user.click(cancelBtn);
    await waitFor(() => {
      expect(screen.queryByText('Criar Novo Evento')).toBeNull();
    });

    // Live events come first, so find this one by its name
    const card = screen.getByRole('heading', { name: events[0].title }).closest('article')!;
    await user.click(within(card).getByRole('button', { name: 'Inscrever-se no evento' }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        '/api/events/hackathon-1/participate',
        expect.objectContaining({ method: 'POST' })
      );
    });
  });
});
