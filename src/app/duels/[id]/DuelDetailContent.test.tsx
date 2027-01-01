import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { getDuelProblemById } from '@/lib/duel-problems';
import { DUEL_TIME_LIMIT_SECONDS } from '@/lib/duels/constants';
import { DuelDetailContent } from './DuelDetailContent';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
}));

vi.mock('@/components/Sidebar', () => ({
  Sidebar: () => <aside aria-label="Sidebar" />,
}));

vi.mock('@/components/CodeEditor', () => ({
  CodeEditor: ({ value, onChange, readOnly }: any) => (
    <textarea
      aria-label="Editor de código"
      value={value}
      readOnly={readOnly}
      onChange={(event) => onChange(event.target.value)}
    />
  ),
}));

const problem = getDuelProblemById('reverse-string');
const challenger = { id: 'user-1', username: 'pedro', avatar_url: null };

const pendingDuel = {
  id: 'duel-1',
  challenger_id: challenger.id,
  opponent_id: null,
  winner_id: null,
  problem_title: problem.title,
  problem_body: JSON.stringify(problem),
  problem_id: problem.id,
  language: 'TS',
  status: 'PENDING',
  time_limit_seconds: DUEL_TIME_LIMIT_SECONDS,
  match_deadline: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  started_at: null,
  finished_at: null,
  closed_reason: null,
  created_at: new Date().toISOString(),
  challenger,
  opponent: null,
  winner: null,
  solutions: [],
  submissions: [],
  evaluations: [],
} as const;

function response(data: unknown) {
  return { ok: true, json: async () => data } as Response;
}

describe('DuelDetailContent matchmaking', () => {
  it('announces executor failures immediately and keeps the submitted draft editable', async () => {
    const duel = {
      ...pendingDuel,
      status: 'ACTIVE',
      opponent_id: 'other',
      opponent: { id: 'other', username: 'bia' },
      started_at: new Date().toISOString(),
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async (_url, init) =>
        init?.method === 'POST'
          ? { ok: false, json: async () => ({ error: 'Executor indisponível. Tente novamente.' }) }
          : response(duel)
      )
    );
    render(<DuelDetailContent user={{ ...challenger, total_xp: 0 }} initialDuel={duel as never} />);
    fireEvent.change(screen.getByRole('textbox', { name: 'Editor de código' }), {
      target: { value: 'function solve(){return 42}' },
    });
    fireEvent.click(screen.getAllByRole('button', { name: 'Executar' })[0]);
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Executor indisponível. Tente novamente.'
    );
    expect(screen.getByRole('tab', { name: 'Console' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('textbox')).toHaveValue('function solve(){return 42}');
  });
  it('explains an automatic draw without claiming human review and removes the header swords', () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => response({}))
    );
    const opponent = { id: 'other', username: 'bia' };
    const duel = {
      ...pendingDuel,
      status: 'CLOSED',
      closed_reason: 'technical_draw',
      opponent_id: 'other',
      opponent,
      evaluations: [{ type: 'AUTOMATIC', system_analysis: { comparison: { criterion: 'tie' } } }],
    };
    const { container } = render(
      <DuelDetailContent user={{ ...challenger, total_xp: 0 }} initialDuel={duel as never} />
    );
    expect(screen.getByText('Empate automático')).toBeInTheDocument();
    expect(screen.getByText(/O empate foi encerrado automaticamente/)).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Como o duelo é decidido' })).toBeInTheDocument();
    expect(container.querySelector('header .lucide-swords')).toBeNull();
  });
  it('gives an eligible nonparticipant a direct link to the persisted review queue', () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => response({}))
    );
    const duel = {
      ...pendingDuel,
      status: 'REVIEW_PENDING',
      closed_reason: 'identical_code',
      opponent_id: 'other',
      opponent: { id: 'other', username: 'bia' },
      evaluations: [
        { type: 'AUTOMATIC', system_analysis: { comparison: { criterion: 'identical_code' } } },
      ],
    };
    render(
      <DuelDetailContent
        user={{ id: 'reviewer', username: 'avaliador', total_xp: 0, role: 'ADMIN' }}
        initialDuel={duel as never}
      />
    );
    expect(screen.getByRole('link', { name: 'Abrir na fila de avaliações' })).toHaveAttribute(
      'href',
      '/evaluations?duel=duel-1'
    );
    expect(screen.getByText(/isso não comprova cópia/)).toBeInTheDocument();
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('opens the challenge automatically when an opponent joins', async () => {
    vi.useFakeTimers();
    const opponent = { id: 'user-2', username: 'oponente', avatar_url: null };
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(response({ ...pendingDuel }))
      .mockResolvedValueOnce(
        response({
          ...pendingDuel,
          status: 'ACTIVE',
          opponent_id: opponent.id,
          opponent,
          started_at: new Date().toISOString(),
          time_limit_seconds: DUEL_TIME_LIMIT_SECONDS,
        })
      );
    vi.stubGlobal('fetch', fetchMock);

    render(
      <DuelDetailContent user={{ ...challenger, total_xp: 0 }} initialDuel={pendingDuel as never} />
    );

    expect(screen.getByText('Aguardando um oponente')).toBeInTheDocument();
    expect(screen.getByText(/não precisa atualizar a página/i)).toBeInTheDocument();

    await act(async () => {
      await Promise.resolve();
      await vi.advanceTimersByTimeAsync(1_500);
    });

    expect(fetchMock.mock.calls.length).toBeGreaterThanOrEqual(2);
    expect(screen.queryByText('Aguardando um oponente')).not.toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Descrição' })).toBeInTheDocument();
    expect(screen.getByText('pedro vs. oponente')).toBeInTheDocument();
  });

  it('uses a two-hour challenge window', () => {
    expect(DUEL_TIME_LIMIT_SECONDS).toBe(7_200);
  });

  it('keeps the duel when the delete question is cancelled', async () => {
    const fetchMock = vi.fn(async (_url: string, _init?: RequestInit) => response(pendingDuel));
    vi.stubGlobal('fetch', fetchMock);
    render(
      <DuelDetailContent user={{ ...challenger, total_xp: 0 }} initialDuel={pendingDuel as never} />
    );
    const deletions = () => fetchMock.mock.calls.filter(([, init]) => init?.method === 'DELETE');
    fireEvent.click(screen.getByRole('button', { name: 'Excluir duelo' }));
    fireEvent.click(screen.getByRole('button', { name: 'Manter duelo' }));
    await act(async () => {});
    expect(deletions()).toHaveLength(0);

    fireEvent.click(screen.getByRole('button', { name: 'Excluir duelo' }));
    await act(async () => {
      fireEvent.click(screen.getAllByRole('button', { name: 'Excluir para sempre' }).at(-1)!);
    });
    expect(deletions()).toHaveLength(1);
  });
});
