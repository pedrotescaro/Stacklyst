'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Check, CircleAlert, CircleCheck, X } from 'lucide-react';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { formatEventDate, formatEventDuration } from '@/lib/event-display';
import { PlatformButton, platformButtonClass } from '@/components/PlatformButton';
import { useEventDialog } from './useEventDialog';
import styles from './event-dialog.module.css';
import { getEventTypeLabel, type EventType } from '@/lib/event-display';
import { EventChallengesSection } from '@/components/events/EventChallengesSection';
import { isKlipyMediaUrl } from '@/lib/klipy';

interface EventParticipantItem {
  id: string;
  score: number;
  joined_at: string;
  user: {
    id: string;
    username: string;
    avatar_url: string | null;
    total_xp: number;
  };
}

interface EventDetails {
  id: string;
  title: string;
  slug: string;
  description: string;
  type: EventType;
  status: string;
  banner_url: string | null;
  min_level: number;
  max_participants: number | null;
  xp_reward: number;
  start_date: string;
  end_date: string;
  creator: { id: string; username: string; avatar_url: string | null };
  company: { name: string; is_verified: boolean } | null;
  participants: EventParticipantItem[];
  _count: { participants: number };
  is_joined?: boolean;
}

interface EventDetailsModalProps {
  open: boolean;
  onClose: () => void;
  eventId: string | null;
  currentUser: any;
  onStatusChange: () => void;
}

export function EventDetailsModal({
  open,
  onClose,
  eventId,
  currentUser,
  onStatusChange,
}: EventDetailsModalProps) {
  const { isEnglish, locale, text } = useLocalizedText();

  const [event, setEvent] = useState<EventDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const reduceMotion = useReducedMotion();
  const dialogRef = useEventDialog(open, onClose, actionLoading);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!open || !eventId) {
      setEvent(null);
      setError(null);
      setFeedbackMessage(null);
      setConfirmingDelete(false);
      return;
    }

    const controller = new AbortController();
    const fetchDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/events/${eventId}`, { signal: controller.signal });
        if (!res.ok) {
          throw new Error('Não foi possível carregar os detalhes do evento.');
        }
        const data = await res.json();
        if (!controller.signal.aborted) setEvent(data);
      } catch (err: any) {
        if (!controller.signal.aborted) setError(err.message || 'Erro ao consultar evento.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    void fetchDetails();
    return () => controller.abort();
  }, [open, eventId]);

  const handleJoin = async () => {
    if (!eventId || !currentUser) return;
    setActionLoading(true);
    setFeedbackMessage(null);
    setError(null);
    try {
      const res = await fetch(`/api/events/${eventId}/participate`, {
        method: 'POST',
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.error === 'EVENT_CLOSED') {
          setEvent((previous) => (previous ? { ...previous, status: 'COMPLETED' } : previous));
          onStatusChange();
        }
        throw new Error(data.message || 'Falha ao se inscrever.');
      }

      setFeedbackMessage(text('Inscrição confirmada com sucesso!', 'Registration confirmed!'));
      setEvent((prev) =>
        prev
          ? {
              ...prev,
              is_joined: true,
              _count: { participants: prev._count.participants + 1 },
              participants: [
                {
                  id: 'temp-' + Date.now(),
                  score: 0,
                  joined_at: new Date().toISOString(),
                  user: {
                    id: currentUser.id,
                    username: currentUser.username,
                    avatar_url: currentUser.avatar_url || null,
                    total_xp: currentUser.total_xp || 0,
                  },
                },
                ...prev.participants,
              ],
            }
          : null
      );
      onStatusChange();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleCancelParticipation = async () => {
    if (!eventId || !currentUser) return;
    setActionLoading(true);
    setFeedbackMessage(null);
    setError(null);
    try {
      const res = await fetch(`/api/events/${eventId}/participate`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.error === 'EVENT_CLOSED') {
          setEvent((previous) => (previous ? { ...previous, status: 'COMPLETED' } : previous));
          onStatusChange();
        }
        throw new Error(data.message || 'Falha ao cancelar inscrição.');
      }

      setFeedbackMessage(text('Inscrição cancelada com sucesso.', 'Participation canceled.'));
      setEvent((prev) =>
        prev
          ? {
              ...prev,
              is_joined: false,
              _count: { participants: Math.max(0, prev._count.participants - 1) },
              participants: prev.participants.filter((p) => p.user.id !== currentUser.id),
            }
          : null
      );
      onStatusChange();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  // The question leaves with its buttons, so focus goes back to the dialog.
  const keepEvent = () => {
    setConfirmingDelete(false);
    dialogRef.current?.focus();
  };

  const handleDeleteEvent = async () => {
    if (!eventId) return;
    setActionLoading(true);
    try {
      const res = await fetch(`/api/events/${eventId}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Não foi possível excluir o evento. Tente novamente.');
      }

      onStatusChange();
      onClose();
    } catch (err: any) {
      keepEvent();
      setError(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const isCreatorOrAdmin =
    currentUser && event && (currentUser.id === event.creator.id || currentUser.role === 'ADMIN');

  const full =
    event?.max_participants != null && event._count.participants >= event.max_participants;
  const facts = event && [
    [text('Início', 'Start'), formatEventDate(event.start_date, locale)],
    [text('Término', 'End'), formatEventDate(event.end_date, locale)],
    [text('Duração', 'Duration'), formatEventDuration(event.start_date, event.end_date, isEnglish)],
    [
      text('Inscritos', 'Registered'),
      event.max_participants
        ? `${event._count.participants} ${text('de', 'of')} ${event.max_participants}`
        : `${event._count.participants}`,
    ],
    [text('Nível mínimo', 'Minimum level'), `${event.min_level}`],
    [text('Recompensa', 'Reward'), `${event.xp_reward} XP`],
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.viewport}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.16 }}
        >
          <div
            className={styles.scrim}
            onClick={() => {
              if (!actionLoading) onClose();
            }}
          />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={text('Detalhes do evento', 'Event details')}
            tabIndex={-1}
            className={styles.dialog}
            initial={reduceMotion ? false : { y: 24 }}
            animate={{ y: 0 }}
            exit={reduceMotion ? undefined : { y: 24 }}
            transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.topbar}>
              <span>{text('Detalhes do evento', 'Event details')}</span>
              <button
                type="button"
                disabled={actionLoading}
                aria-label={text('Fechar detalhes do evento', 'Close event details')}
                onClick={onClose}
                className={styles.close}
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            {loading ? (
              <div className={styles.waiting} role="status">
                <span className="sr-only">
                  {text('Carregando informações do evento...', 'Loading event details...')}
                </span>
                {[0, 1, 2, 3].map((item) => (
                  <div key={item} className="dd-skeleton dd-skeleton-post" aria-hidden="true" />
                ))}
              </div>
            ) : error && !event ? (
              <div className={styles.trouble} role="alert">
                <h2>{text('Não deu para abrir o evento', 'Could not open the event')}</h2>
                <p>{error}</p>
                <PlatformButton variant="neutral" onClick={onClose}>
                  {text('Fechar', 'Close')}
                </PlatformButton>
              </div>
            ) : event && facts ? (
              <>
                <div
                  className={styles.scroll}
                  tabIndex={0}
                  role="region"
                  aria-label={text('Conteúdo do evento', 'Event content')}
                >
                  {event.banner_url && (
                    <div className={styles.detailBanner}>
                      <Image
                        src={event.banner_url}
                        alt=""
                        fill
                        sizes="(max-width: 639px) 100vw, 720px"
                      />
                    </div>
                  )}
                  <div className={styles.heading}>
                    <h2>{event.title}</h2>
                    <p>
                      {getEventTypeLabel(event.type, isEnglish)} ·{' '}
                      {event.company?.name ?? `@${event.creator.username}`}
                    </p>
                    <ul className={styles.tags}>
                      <li data-live={event.status === 'ONGOING' || undefined}>
                        {event.status === 'ONGOING'
                          ? text('Acontecendo agora', 'Happening now')
                          : event.status === 'COMPLETED'
                            ? text('Encerrado', 'Ended')
                            : text('Em breve', 'Upcoming')}
                      </li>
                      {event.is_joined && (
                        <li data-live="true">
                          <Check size={16} strokeWidth={3} aria-hidden="true" />
                          {text('Você está inscrito', 'You are registered')}
                        </li>
                      )}
                    </ul>
                  </div>

                  {feedbackMessage && (
                    <p role="status" className={styles.feedback}>
                      <CircleCheck size={20} aria-hidden="true" />
                      {feedbackMessage}
                    </p>
                  )}
                  {error && (
                    <p role="alert" className={styles.feedback} data-error="true">
                      <CircleAlert size={20} aria-hidden="true" />
                      {error}
                    </p>
                  )}

                  <section>
                    <dl className={styles.facts}>
                      {facts.map(([label, value]) => (
                        <div key={label}>
                          <dt>{label}</dt>
                          <dd>{value}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className={styles.hint}>
                      {text('Horário de Brasília (UTC−3)', 'Brasília time (UTC−3)')}
                    </p>
                  </section>

                  <section>
                    <h3>{text('Sobre o evento e regras', 'About the event and rules')}</h3>
                    <p className={styles.prose}>{event.description}</p>
                  </section>

                  <EventChallengesSection eventId={event.id} />

                  <section>
                    <h3>
                      {text('Ranking', 'Leaderboard')} ({event.participants.length})
                    </h3>
                    {event.participants.length === 0 ? (
                      <p className={styles.hint}>
                        {text(
                          'Ninguém se inscreveu ainda. Seja a primeira pessoa.',
                          'Nobody has registered yet. Be the first.'
                        )}
                      </p>
                    ) : (
                      <ol
                        className={styles.people}
                        tabIndex={0}
                        aria-label={text('Participantes do evento', 'Event participants')}
                      >
                        {event.participants.map((participant, index) => (
                          <li
                            key={participant.id}
                            data-me={currentUser?.id === participant.user.id || undefined}
                          >
                            <span className={styles.rank}>{index + 1}</span>
                            <span className={styles.face} aria-hidden="true">
                              {participant.user.avatar_url ? (
                                <Image
                                  src={participant.user.avatar_url}
                                  alt=""
                                  width={40}
                                  height={40}
                                  unoptimized={isKlipyMediaUrl(participant.user.avatar_url)}
                                />
                              ) : (
                                participant.user.username.slice(0, 2).toUpperCase()
                              )}
                            </span>
                            <span className={styles.person}>
                              @{participant.user.username}
                              {currentUser?.id === participant.user.id && text(' (você)', ' (you)')}
                            </span>
                            <span className={styles.score}>
                              {participant.score > 0
                                ? `${participant.score} pts`
                                : `${participant.user.total_xp} XP`}
                            </span>
                          </li>
                        ))}
                      </ol>
                    )}
                  </section>
                </div>

                {confirmingDelete ? (
                  <div
                    key="confirm"
                    className={styles.footer}
                    role="group"
                    aria-labelledby="delete-event-title"
                  >
                    <p id="delete-event-title" className={styles.question}>
                      {text(
                        'Excluir este evento? Não dá para desfazer.',
                        'Delete this event? This cannot be undone.'
                      )}
                    </p>
                    <PlatformButton
                      autoFocus
                      variant="neutral"
                      disabled={actionLoading}
                      onClick={keepEvent}
                    >
                      {text('Manter evento', 'Keep event')}
                    </PlatformButton>
                    <PlatformButton
                      variant="danger"
                      disabled={actionLoading}
                      onClick={handleDeleteEvent}
                    >
                      {actionLoading
                        ? text('Excluindo...', 'Deleting...')
                        : text('Excluir', 'Delete')}
                    </PlatformButton>
                  </div>
                ) : (
                  <div key="actions" className={styles.footer}>
                    {isCreatorOrAdmin && (
                      <PlatformButton
                        variant="danger"
                        className={styles.first}
                        disabled={actionLoading}
                        onClick={() => setConfirmingDelete(true)}
                      >
                        {text('Excluir evento', 'Delete event')}
                      </PlatformButton>
                    )}
                    {event.status === 'COMPLETED' ? (
                      <span className={styles.closed}>
                        {text('Evento encerrado', 'Event ended')}
                      </span>
                    ) : event.is_joined ? (
                      <PlatformButton
                        variant="neutral"
                        disabled={actionLoading}
                        onClick={handleCancelParticipation}
                      >
                        {actionLoading
                          ? text('Cancelando...', 'Canceling...')
                          : text('Cancelar inscrição', 'Cancel registration')}
                      </PlatformButton>
                    ) : !currentUser ? (
                      <Link href="/login" className={platformButtonClass()}>
                        {text('Entrar para participar', 'Sign in to participate')}
                      </Link>
                    ) : (
                      <PlatformButton disabled={actionLoading || full} onClick={handleJoin}>
                        {actionLoading
                          ? text('Inscrevendo...', 'Registering...')
                          : full
                            ? text('Vagas esgotadas', 'Event full')
                            : text('Inscrever-se no evento', 'Register for event')}
                      </PlatformButton>
                    )}
                  </div>
                )}
              </>
            ) : null}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
