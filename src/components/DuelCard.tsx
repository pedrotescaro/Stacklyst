'use client';

import { useLocalizedText } from '@/i18n/useLocalizedText';
import { LanguageTag, getLanguageColor } from './LanguageTag';

interface DuelUser {
  username: string;
}

interface DuelSolution {
  user_id: string;
  vote_count: number;
}

interface Duel {
  id: string;
  problem_title: string;
  language: string;
  status: 'PENDING' | 'ACTIVE' | 'VOTING' | 'FINISHED';
  challenger: DuelUser;
  opponent?: DuelUser | null;
  solutions: DuelSolution[];
  created_at: string;
}

interface DuelCardProps {
  duel: Duel;
}

export function DuelCard({ duel }: DuelCardProps) {
  const { text } = useLocalizedText();
  const totalVotes = duel.solutions.reduce((s, sol) => s + sol.vote_count, 0);

  const challengerVotes = duel.solutions[0]?.vote_count ?? 0;
  const opponentVotes = duel.solutions[1]?.vote_count ?? 0;

  const challengerPercent = totalVotes > 0 ? Math.round((challengerVotes / totalVotes) * 100) : 50;
  const opponentPercent = totalVotes > 0 ? 100 - challengerPercent : 50;

  const langColor = getLanguageColor(duel.language);

  const statusLabel = {
    PENDING: text('Aguardando oponente', 'Waiting for an opponent'),
    ACTIVE: text('Em andamento', 'In progress'),
    VOTING: text('Em votação', 'Voting open'),
    FINISHED: text('Finalizado', 'Finished'),
  };
  return (
    <article
      className="min-w-0 rounded-[28px] bg-dd-surface p-5 text-dd-text"
      aria-label={text('Duelo de código', 'Code duel')}
    >
      <h3 className="text-xl font-extrabold tracking-[-.03em] [overflow-wrap:anywhere]">
        {duel.problem_title}
      </h3>
      <div className="mb-6 mt-2 flex flex-wrap items-center gap-3 text-[13px] font-medium">
        <LanguageTag language={duel.language} flat className="text-[13px]" />
        {statusLabel[duel.status]}
      </div>
      {(
        [
          [duel.challenger, challengerVotes, challengerPercent, langColor],
          [duel.opponent, opponentVotes, opponentPercent, '#f5a623'],
        ] as const
      ).map(([person, votes, percent, color], index) =>
        person ? (
          <div className="mt-4" key={index}>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <strong className="text-[15px] [overflow-wrap:anywhere]">{person.username}</strong>
              <span className="text-[13px] tabular-nums">
                {votes} {votes === 1 ? text('voto', 'vote') : text('votos', 'votes')} ({percent}%)
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-dd-bg">
              <div
                className="h-full origin-left rounded-full motion-safe:transition-transform motion-safe:duration-200"
                style={{ transform: 'scaleX(' + percent / 100 + ')', backgroundColor: color }}
              />
            </div>
          </div>
        ) : (
          <p key={index} className="mt-4 text-[15px] text-dd-muted">
            {statusLabel.PENDING}
          </p>
        )
      )}
    </article>
  );
}
