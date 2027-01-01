'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';
import type { Language } from '@prisma/client';
import { Swords } from 'lucide-react';
import { AuthorAvatar } from '@/components/AuthorAvatar';
import { BotSheet } from '@/components/BotSheet';
import { Pills } from '@/components/Pills';
import { Sidebar } from '@/components/Sidebar';
import { VersusStage } from '@/components/duels/VersusStage';
import { Bot, type BotMood } from '@/components/home/Bot';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { parseProblemFromJson } from '@/lib/duel-problems';
import { getDuelListingExpiryAt, isDuelVisibleInListing } from '@/lib/duels/listing';
import { CreateDuel } from './CreateDuel';
import { DUEL_LANGUAGES } from './labels';
import styles from './DuelsContent.module.css';

interface DuelsContentProps {
  user: {
    id: string;
    username: string;
    avatar_url?: string | null;
    total_xp: number;
    streak?: number;
  };
  initialDuels: any[];
}

function formatInvitationTime(totalSeconds: number) {
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const seconds = totalSeconds % 60;
  return `${days}d ${hours.toString().padStart(2, '0')}h ${minutes
    .toString()
    .padStart(2, '0')}m ${seconds.toString().padStart(2, '0')}s`;
}

function pickPlayer({ username, avatar_url, avatar_config }: any) {
  return { username, avatar_url, avatar_config };
}

export function DuelsContent({ user, initialDuels }: DuelsContentProps) {
  const { text } = useLocalizedText();
  const router = useRouter();
  const [duels, setDuels] = useState<any[]>(initialDuels);
  const [listingNow, setListingNow] = useState(() => Date.now());
  const [selectedLang, setSelectedLang] = useState<Language>('TS');
  const [filterLang, setFilterLang] = useState<Language | 'ALL'>('ALL');
  const [isMatchmaking, setIsMatchmaking] = useState(false);
  const [showDuelForm, setShowDuelForm] = useState(false);
  const [mood, setMood] = useState<BotMood>('idle');

  // Incoming duel challenge state
  const [incomingRequest, setIncomingRequest] = useState<any | null>(null);
  /** Closed without an answer: still valid, but not shown again on this visit. */
  const dismissed = useRef<string[]>([]);
  const [requestTimeLeft, setRequestTimeLeft] = useState<number>(0);
  const [respondingToRequest, setRespondingToRequest] = useState(false);
  const [cooldownAlert, setCooldownAlert] = useState<string | null>(null);

  // The robot likes the choice for a moment.
  useEffect(() => {
    if (mood !== 'happy') return;
    const timer = window.setTimeout(() => setMood('idle'), 900);
    return () => window.clearTimeout(timer);
  }, [mood, selectedLang]);

  // Poll for incoming duel requests
  useEffect(() => {
    const checkRequests = async () => {
      try {
        const res = await fetch('/api/duels/pending-requests');
        if (res.ok) {
          const list: any[] = (await res.json()) ?? [];
          const req = list.find((item) => !dismissed.current.includes(item.id));
          if (req) {
            setIncomingRequest(req);
            const remaining = Math.max(
              0,
              Math.floor((new Date(req.expires_at).getTime() - Date.now()) / 1000)
            );
            setRequestTimeLeft(remaining);
          } else {
            setIncomingRequest(null);
          }
        }
      } catch {
        // ignore
      }
    };

    checkRequests();
    const interval = setInterval(checkRequests, 4000);
    return () => clearInterval(interval);
  }, []);

  // Countdown timer for incoming request
  useEffect(() => {
    if (!incomingRequest) return;
    const timer = setInterval(() => {
      setRequestTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIncomingRequest(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [incomingRequest]);

  const handleRespondRequest = async (action: 'ACCEPT' | 'REJECT') => {
    if (!incomingRequest || respondingToRequest) return;
    setRespondingToRequest(true);

    try {
      const res = await fetch('/api/duels/respond', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          request_id: incomingRequest.id,
          action,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setIncomingRequest(null);
        if (action === 'ACCEPT' && data.duel?.id) {
          router.push(`/duels/${data.duel.id}`);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setRespondingToRequest(false);
    }
  };

  const refreshDuels = async () => {
    try {
      const res = await fetch('/api/duels');
      if (res.ok) {
        const data = await res.json();
        setDuels(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const nextExpiry = duels.reduce<number | null>((nearest, duel) => {
      const expiry = getDuelListingExpiryAt(duel);
      if (expiry === null || expiry <= Date.now()) return nearest;
      return nearest === null ? expiry : Math.min(nearest, expiry);
    }, null);
    if (nextExpiry === null) return;

    const timer = window.setTimeout(() => setListingNow(Date.now()), nextExpiry - Date.now());
    return () => window.clearTimeout(timer);
  }, [duels, listingNow]);

  const handleQuickMatch = async () => {
    setIsMatchmaking(true);
    setCooldownAlert(null);

    try {
      const res = await fetch('/api/duels', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          isQuickMatch: true,
          language: selectedLang,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        if (data.duel?.id) router.push(`/duels/${data.duel.id}`);
      } else {
        setCooldownAlert(
          data.error || text('Erro ao iniciar matchmaking.', 'Error starting matchmaking.')
        );
      }
    } catch (err: any) {
      setCooldownAlert(
        err.message || text('Erro durante o matchmaking.', 'Error during matchmaking.')
      );
    } finally {
      setIsMatchmaking(false);
    }
  };

  const filteredDuels = duels.filter((d) => {
    if (!isDuelVisibleInListing(d, listingNow)) return false;
    if (filterLang === 'ALL') return true;
    return d.language === filterLang;
  });

  return (
    <div className="dd-platform-shell">
      <Sidebar user={user} />

      <div className={`dd-platform-body ${styles.layout}`}>
        <main className={`dd-platform-main ${styles.arena}`}>
          <header className={styles.header}>
            <div>
              <h1>{text('Duelos', 'Duels')}</h1>
              <p>{text('Desafios de código, um contra um.', 'Coding challenges, one on one.')}</p>
            </div>
            <button
              type="button"
              className={styles.primary}
              data-quiet={showDuelForm ? '' : undefined}
              onClick={() => setShowDuelForm(!showDuelForm)}
              aria-expanded={showDuelForm}
              aria-controls="create-duel"
            >
              {showDuelForm ? text('Fechar', 'Close') : text('Criar duelo', 'Create duel')}
            </button>
          </header>

          {showDuelForm && (
            <CreateDuel
              onPublished={async () => {
                setShowDuelForm(false);
                await refreshDuels();
              }}
            />
          )}

          <section className={styles.match} aria-labelledby="quick-match">
            <VersusStage
              you={user}
              searching={isMatchmaking}
              mood={cooldownAlert ? 'oops' : isMatchmaking ? 'effort' : mood}
            />
            <div className={styles.matchBody}>
              <div>
                <h2 id="quick-match">{text('Fila rápida 1v1', 'Quick 1v1 queue')}</h2>
                <p>
                  {text(
                    'Escolha a linguagem e encontre seu próximo rival.',
                    'Pick a language and find your next rival.'
                  )}
                </p>
              </div>
              <Pills
                label={text('Linguagem do duelo', 'Duel language')}
                value={selectedLang}
                options={DUEL_LANGUAGES}
                onChange={(language) => {
                  setSelectedLang(language);
                  setMood('happy');
                }}
              />
              {cooldownAlert && (
                <p className={styles.alert} role="alert">
                  {cooldownAlert}
                </p>
              )}
              <button
                type="button"
                className={styles.primary}
                onClick={handleQuickMatch}
                disabled={isMatchmaking}
              >
                <Swords size={20} aria-hidden="true" />
                {isMatchmaking
                  ? text('Procurando um rival…', 'Looking for a rival…')
                  : text('Entrar na fila rápida 1v1', 'Join quick 1v1 queue')}
              </button>
            </div>
          </section>

          <section className={styles.community} aria-labelledby="community-duels">
            <div className={styles.communityHead}>
              <h2 id="community-duels">{text('Na comunidade', 'In the community')}</h2>
              <span>
                {filteredDuels.length}{' '}
                {filteredDuels.length === 1 ? text('duelo', 'duel') : text('duelos', 'duels')}
              </span>
            </div>
            <Pills
              label={text('Filtrar duelos por linguagem', 'Filter duels by language')}
              value={filterLang}
              options={[{ id: 'ALL', label: text('Todas', 'All') }, ...DUEL_LANGUAGES]}
              onChange={setFilterLang}
            />

            {filteredDuels.length === 0 ? (
              <div className={styles.empty}>
                <div className={styles.emptyBot}>
                  <Bot mood="sleep" />
                </div>
                <h3>{text('Nenhum duelo por aqui', 'No duels here')}</h3>
                <p>
                  {text(
                    'Entre na fila rápida ou crie um desafio para a comunidade.',
                    'Join the quick queue or create a community challenge.'
                  )}
                </p>
              </div>
            ) : (
              <ul className={styles.duelList}>
                {filteredDuels.map((duel) => {
                  const isPending = duel.status === 'PENDING';
                  const status = isPending
                    ? text('Vaga aberta', 'Open slot')
                    : duel.status === 'ACTIVE'
                      ? text('Em andamento', 'In progress')
                      : duel.status === 'REVIEW_PENDING'
                        ? text('Em avaliação', 'Under review')
                        : text('Finalizado', 'Finished');
                  return (
                    <li key={duel.id}>
                      <Link href={`/duels/${duel.id}`} className={styles.duelCard}>
                        <span className={styles.languageTile} aria-hidden="true">
                          <Image
                            src={`/languages/${duel.language.toLowerCase()}.svg`}
                            alt=""
                            width={40}
                            height={40}
                          />
                        </span>
                        <div className={styles.cardBody}>
                          <h3>{duel.problem_title}</h3>
                          <p className={styles.status} data-open={isPending || undefined}>
                            {status}
                          </p>
                          <p className={styles.statement}>
                            {(
                              parseProblemFromJson(duel.problem_body)?.description ??
                              duel.problem_body
                            ).replaceAll('`', '')}
                          </p>
                        </div>
                        <div className={styles.cardFooter}>
                          <span className={styles.participants}>
                            <AuthorAvatar {...pickPlayer(duel.challenger)} size="md" decorative />
                            {duel.opponent ? (
                              <AuthorAvatar {...pickPlayer(duel.opponent)} size="md" decorative />
                            ) : (
                              <span className={styles.vacancy} aria-hidden="true">
                                ?
                              </span>
                            )}
                            <span className={styles.names}>
                              {duel.challenger.username} vs.{' '}
                              {duel.opponent?.username ?? text('você?', 'you?')}
                            </span>
                          </span>
                          <span className={styles.enter} data-open={isPending || undefined}>
                            {isPending ? text('Entrar', 'Join') : text('Ver duelo', 'View duel')}
                          </span>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </main>

        <aside className={styles.guide} aria-label={text('Sobre os duelos', 'About duels')}>
          <h2>{text('Como funciona', 'How it works')}</h2>
          <ol>
            <li>{text('Escolha a linguagem.', 'Pick a language.')}</li>
            <li>
              {text(
                'Entre na fila ou abra um duelo da comunidade.',
                'Join the queue or open a community duel.'
              )}
            </li>
            <li>
              {text(
                'Os dois resolvem o mesmo problema. Vence a melhor solução.',
                'You both solve the same problem. The best solution wins.'
              )}
            </li>
          </ol>
          <Link href="/ranking" className={styles.primary} data-quiet="">
            {text('Ver ranking', 'View ranking')}
          </Link>
        </aside>
      </div>

      <AnimatePresence>
        {incomingRequest && (
          <BotSheet
            key={incomingRequest.id}
            mood="prompt"
            title={text(
              `${incomingRequest.sender.username} desafiou você`,
              `${incomingRequest.sender.username} challenged you`
            )}
            onClose={() => {
              dismissed.current.push(incomingRequest.id);
              setIncomingRequest(null);
            }}
          >
            <p>
              {text('Duelo de', 'A')}{' '}
              {DUEL_LANGUAGES.find((item) => item.id === incomingRequest.language)?.label ??
                incomingRequest.language}{' '}
              {text('contra quem tem', 'duel against someone with')}{' '}
              {incomingRequest.sender.total_xp} XP.
            </p>
            <strong className={styles.countdown}>{formatInvitationTime(requestTimeLeft)}</strong>
            <button
              type="button"
              data-primary=""
              onClick={() => handleRespondRequest('ACCEPT')}
              disabled={respondingToRequest}
            >
              {text('Aceitar duelo', 'Accept duel')}
            </button>
            <button
              type="button"
              onClick={() => handleRespondRequest('REJECT')}
              disabled={respondingToRequest}
            >
              {text('Recusar', 'Decline')}
            </button>
            <p>
              {text(
                'Recusar ou deixar o tempo passar não tira XP.',
                'Declining or running out of time does not cost XP.'
              )}
            </p>
          </BotSheet>
        )}
      </AnimatePresence>
    </div>
  );
}
