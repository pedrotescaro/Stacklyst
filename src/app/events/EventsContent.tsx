'use client';

import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check, Plus } from 'lucide-react';
import { PlatformPageShell } from '@/components/PlatformPageShell';
import { PlatformButton, platformButtonClass } from '@/components/PlatformButton';
import { ChoiceKeys } from '@/components/stage/ChoiceKeys';
import { PageStage, SignFact } from '@/components/stage/PageStage';
import { PageToast, usePageNotice } from '@/components/stage/PageToast';
import styles from './events.module.css';
import {
  formatEventDate,
  formatEventDuration,
  getEventDay,
  getEventTypeLabel,
  type EventType,
} from '@/lib/event-display';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { CreateEventModal } from '@/components/events/CreateEventModal';
import { EventDetailsModal } from '@/components/events/EventDetailsModal';

export interface EventItem {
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
  creator: { username: string };
  company: { name: string; is_verified: boolean } | null;
  _count: { participants: number };
  is_joined?: boolean;
  user_participation?: any;
}

export interface EventFilters {
  types: EventType[];
}

const EVENT_TYPES: EventType[] = ['HACKATHON', 'CHAMPIONSHIP', 'WORKSHOP', 'CHALLENGE'];

/** What is happening comes first; what already ended stays last. */
const GROUPS: { status: string; label: [string, string] }[] = [
  { status: 'ONGOING', label: ['Acontecendo agora', 'Happening now'] },
  { status: 'UPCOMING', label: ['Próximos', 'Coming up'] },
  { status: 'COMPLETED', label: ['Encerrados', 'Ended'] },
];
const groupOf = (event: EventItem) =>
  event.status === 'ONGOING' || event.status === 'COMPLETED' ? event.status : 'UPCOMING';

const EMPTY_FILTERS: EventFilters = { types: [] };

export function filterEvents(events: EventItem[], filters: EventFilters) {
  if (filters.types.length === 0) return events;
  return events.filter((event) => filters.types.includes(event.type));
}

export function EventsContent({ user }: { user: any }) {
  const { isEnglish, locale, text } = useLocalizedText();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [filters, setFilters] = useState<EventFilters>(EMPTY_FILTERS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const { notice, notify, clear } = usePageNotice();
  const [requestVersion, setRequestVersion] = useState(0);
  const [joiningId, setJoiningId] = useState<string | null>(null);
  const [joinedMap, setJoinedMap] = useState<Record<string, boolean>>({});
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadEvents() {
      setLoading(true);
      setError(false);

      try {
        const response = await fetch('/api/events', { signal: controller.signal });
        if (!response.ok) throw new Error('Não foi possível consultar os eventos agora.');

        const data = await response.json();
        if (!controller.signal.aborted) setEvents(Array.isArray(data) ? data : []);
      } catch (loadError) {
        if ((loadError as Error).name !== 'AbortError') setError(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadEvents();
    return () => controller.abort();
  }, [requestVersion]);

  const filteredEvents = useMemo(() => filterEvents(events, filters), [events, filters]);
  const activeFilterCount = filters.types.length;

  const toggleType = (type: EventType) => {
    setFilters((current) => ({
      types: current.types.includes(type)
        ? current.types.filter((item) => item !== type)
        : [...current.types, type],
    }));
  };

  const clearFilters = () => setFilters(EMPTY_FILTERS);

  const handleJoinEvent = async (eventId: string) => {
    if (!user) return;
    setJoiningId(eventId);
    clear();
    try {
      const response = await fetch(`/api/events/${eventId}/participate`, {
        method: 'POST',
      });
      if (response.ok) {
        setJoinedMap((current) => ({ ...current, [eventId]: true }));
        notify(
          text('Inscrição no evento realizada com sucesso!', 'Event registration successful!')
        );
        setRequestVersion((version) => version + 1);
      } else {
        const errorData = await response.json();
        notify(
          errorData.message ||
            text(
              'Não foi possível se inscrever neste evento.',
              'Could not register for this event.'
            ),
          'error'
        );
        if (errorData.error === 'EVENT_CLOSED' || errorData.error === 'EVENT_FULL')
          setRequestVersion((version) => version + 1);
      }
    } catch {
      notify(
        text(
          'Não foi possível se inscrever. Verifique sua conexão e tente novamente.',
          'Could not register. Check your connection and try again.'
        ),
        'error'
      );
    } finally {
      setJoiningId(null);
    }
  };

  const handleCancelEvent = async (eventId: string) => {
    if (!user) return;
    setJoiningId(eventId);
    clear();
    try {
      const response = await fetch(`/api/events/${eventId}/participate`, {
        method: 'DELETE',
      });
      if (response.ok) {
        setJoinedMap((current) => ({ ...current, [eventId]: false }));
        notify(text('Inscrição cancelada com sucesso.', 'Event registration canceled.'));
        setRequestVersion((version) => version + 1);
      } else {
        const body = await response.json();
        notify(
          body.message ||
            text('Não foi possível cancelar a inscrição.', 'Could not cancel registration.'),
          'error'
        );
        if (body.error === 'EVENT_CLOSED') setRequestVersion((version) => version + 1);
      }
    } catch {
      notify(
        text(
          'Não foi possível cancelar a inscrição. Verifique sua conexão.',
          'Could not cancel registration. Check your connection.'
        ),
        'error'
      );
    } finally {
      setJoiningId(null);
    }
  };

  const handleEventCreated = () => {
    notify(
      text('Evento criado e publicado com sucesso!', 'Event created and published successfully!')
    );
    setRequestVersion((version) => version + 1);
  };

  const firstLoad = loading && !events.length;
  // A refresh that fails keeps the list: what is on screen is still useful.
  const failed = !loading && error && !events.length;
  const open = events.filter((event) => event.status !== 'COMPLETED');
  const next =
    open.find((event) => event.status === 'ONGOING') ??
    [...open].sort((a, b) => a.start_date.localeCompare(b.start_date))[0];
  const nextDay = next && getEventDay(next.start_date, locale);
  const mood =
    failed || notice?.type === 'error'
      ? 'oops'
      : notice
        ? 'happy'
        : !loading && !filteredEvents.length
          ? 'prompt'
          : 'idle';

  const renderEvent = (event: EventItem) => {
    const isJoined = joinedMap[event.id] ?? event.is_joined ?? false;
    const taken = event._count.participants;
    const full = event.max_participants !== null && taken >= event.max_participants;
    const completed = event.status === 'COMPLETED';
    const { day, month } = getEventDay(event.start_date, locale);
    const openDetails = () => {
      setSelectedEventId(event.id);
      setIsDetailsModalOpen(true);
    };
    return (
      <article key={event.id} className={styles.event} data-status={event.status}>
        {event.banner_url && (
          <div className={styles.banner}>
            <Image src={event.banner_url} alt="" fill sizes="(max-width: 767px) 100vw, 780px" />
          </div>
        )}
        {/* The full dates are written below, with their time zone. */}
        <div className={styles.day} aria-hidden="true">
          <strong>{day}</strong>
          <span>{month}</span>
        </div>
        <div className={styles.body}>
          <p className={styles.kind}>
            {getEventTypeLabel(event.type, isEnglish)} ·{' '}
            {event.company?.name ?? `@${event.creator.username}`}
          </p>
          <h3 className={styles.title}>
            <button type="button" onClick={openDetails}>
              {event.title}
            </button>
          </h3>
          <p className={styles.description}>{event.description}</p>
          <ul className={styles.tags}>
            {isJoined && (
              <li data-on="true">
                <Check size={16} strokeWidth={3} aria-hidden="true" />
                {text('Você está inscrito', 'You are registered')}
              </li>
            )}
            <li>{event.xp_reward} XP</li>
            <li>
              {text('Nível', 'Level')} {event.min_level} {text('ou superior', 'or higher')}
            </li>
          </ul>
          <dl className={styles.details}>
            <div>
              <dt>{text('Início', 'Start')}</dt>
              <dd>
                <time dateTime={event.start_date}>{formatEventDate(event.start_date, locale)}</time>
              </dd>
            </div>
            <div>
              <dt>{text('Término', 'End')}</dt>
              <dd>
                <time dateTime={event.end_date}>{formatEventDate(event.end_date, locale)}</time>
              </dd>
            </div>
          </dl>
          <div className={styles.note}>
            <span>{text('Horário de Brasília (UTC−3)', 'Brasília time (UTC−3)')}</span>
            <span>
              {text('Duração:', 'Duration:')}{' '}
              {formatEventDuration(event.start_date, event.end_date, isEnglish)}
            </span>
          </div>
          <div className={styles.seats}>
            {event.max_participants !== null && (
              <span
                className={styles.seatsBar}
                style={
                  {
                    '--part': Math.min(1, taken / Math.max(1, event.max_participants)),
                  } as CSSProperties
                }
                aria-hidden="true"
              />
            )}
            <p>
              {event.max_participants !== null
                ? text(
                    `${taken} de ${event.max_participants} vagas preenchidas`,
                    `${taken} of ${event.max_participants} spots taken`
                  )
                : text(
                    `${taken} ${taken === 1 ? 'pessoa inscrita' : 'pessoas inscritas'}, sem limite de vagas`,
                    `${taken} ${taken === 1 ? 'person' : 'people'} registered, unlimited spots`
                  )}
            </p>
          </div>
          <div className={styles.actions}>
            {completed ? (
              <span className={styles.closed}>{text('Evento encerrado', 'Event ended')}</span>
            ) : isJoined ? (
              <PlatformButton
                variant="danger"
                disabled={joiningId !== null}
                onClick={() => handleCancelEvent(event.id)}
              >
                {joiningId === event.id
                  ? text('Cancelando...', 'Canceling...')
                  : text('Cancelar inscrição', 'Cancel registration')}
              </PlatformButton>
            ) : !user ? (
              <Link href="/login" className={platformButtonClass()}>
                {text('Entrar para participar', 'Sign in to participate')}
              </Link>
            ) : (
              <PlatformButton
                disabled={joiningId !== null || full}
                onClick={() => handleJoinEvent(event.id)}
              >
                {joiningId === event.id
                  ? text('Inscrevendo...', 'Registering...')
                  : full
                    ? text('Vagas esgotadas', 'Event full')
                    : text('Inscrever-se no evento', 'Register for event')}
              </PlatformButton>
            )}
            <PlatformButton variant="neutral" onClick={openDetails}>
              {text('Ver detalhes', 'View details')}
            </PlatformButton>
          </div>
        </div>
      </article>
    );
  };

  return (
    <PlatformPageShell user={user}>
      <div className={styles.page}>
        <PageStage
          tone="sky"
          mood={mood}
          title={text('Eventos', 'Events')}
          lead={text('Aprenda, dispute e ganhe XP.', 'Learn, compete and earn XP.')}
          signKey={firstLoad ? 'loading' : failed ? 'failed' : (next?.id ?? 'none')}
          sign={
            firstLoad ? (
              <p>{text('Abrindo a agenda', 'Opening the calendar')}</p>
            ) : failed ? (
              <p>{text('Sem conexão com a agenda', 'Calendar is out of reach')}</p>
            ) : nextDay ? (
              <SignFact value={`${nextDay.day} ${nextDay.month}`}>
                {next.status === 'ONGOING'
                  ? text('Acontecendo agora', 'Happening now')
                  : text('Próximo evento', 'Next event')}
              </SignFact>
            ) : (
              <p>{text('Agenda livre por enquanto', 'Nothing scheduled yet')}</p>
            )
          }
          actions={
            user ? (
              <button type="button" onClick={() => setIsCreateModalOpen(true)}>
                <Plus size={18} aria-hidden="true" />
                {text('Criar Evento', 'Create Event')}
              </button>
            ) : (
              <Link href="/login">{text('Entrar para criar', 'Sign in to create')}</Link>
            )
          }
        />
        <div className={styles.filters}>
          <ChoiceKeys
            legend={text('Tipo de evento', 'Event type')}
            hideLegend
            name="event-type"
            options={EVENT_TYPES.map((value) => ({
              value,
              label: getEventTypeLabel(value, isEnglish),
            }))}
            selected={filters.types}
            onToggle={toggleType}
          />
          <div className={styles.results}>
            <p aria-live="polite">
              {firstLoad
                ? text('Atualizando eventos...', 'Updating events...')
                : failed
                  ? text('Agenda indisponível', 'Calendar unavailable')
                  : `${filteredEvents.length} ${filteredEvents.length === 1 ? text('evento encontrado', 'event found') : text('eventos encontrados', 'events found')}`}
            </p>
            {activeFilterCount > 0 && (
              <button type="button" onClick={clearFilters}>
                {text('Limpar', 'Clear')}
              </button>
            )}
          </div>
        </div>
        {firstLoad ? (
          <div
            aria-label={text('Carregando eventos disponíveis', 'Loading available events')}
            aria-busy="true"
            className={styles.list}
          >
            {[0, 1, 2].map((item) => (
              <div key={item} className={styles.event} aria-hidden="true">
                <div className={`dd-skeleton dd-skeleton-post ${styles.dayBone}`} />
                <div className={styles.body}>
                  <div className={`dd-skeleton dd-skeleton-post ${styles.bone}`} />
                  <div className={`dd-skeleton dd-skeleton-post ${styles.bone}`} />
                  <div className={`dd-skeleton dd-skeleton-post ${styles.bone}`} />
                </div>
              </div>
            ))}
          </div>
        ) : failed ? (
          <div className={styles.empty}>
            <h2>{text('Falha ao carregar os eventos', 'Failed to load events')}</h2>
            <p>
              {text(
                'Verifique sua conexão e tente novamente.',
                'Check your connection and try again.'
              )}
            </p>
            <PlatformButton onClick={() => setRequestVersion((version) => version + 1)}>
              {text('Tentar novamente', 'Try again')}
            </PlatformButton>
          </div>
        ) : !filteredEvents.length ? (
          <div className={styles.empty}>
            <h2>
              {events.length === 0
                ? text('Nenhum evento no momento', 'No events right now')
                : text('Nenhum evento combina com os filtros', 'No events match these filters')}
            </h2>
            <p>
              {events.length === 0
                ? text(
                    'Os próximos aparecem aqui assim que forem publicados.',
                    'Upcoming ones appear here as soon as they are published.'
                  )
                : text('Tente outro tipo de evento.', 'Try another type of event.')}
            </p>
            {activeFilterCount > 0 && (
              <PlatformButton onClick={clearFilters}>
                {text('Limpar filtros', 'Clear filters')}
              </PlatformButton>
            )}
          </div>
        ) : (
          GROUPS.map(({ status, label }) => {
            const items = filteredEvents.filter((event) => groupOf(event) === status);
            if (!items.length) return null;
            return (
              <section key={status} aria-labelledby={`events-${status}`} className={styles.group}>
                <h2 id={`events-${status}`}>{text(...label)}</h2>
                <div className={styles.list}>{items.map(renderEvent)}</div>
              </section>
            );
          })
        )}
        <PageToast notice={notice} onClose={clear} />
      </div>
      <CreateEventModal
        open={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreated={handleEventCreated}
      />
      <EventDetailsModal
        open={isDetailsModalOpen}
        onClose={() => {
          setIsDetailsModalOpen(false);
          setSelectedEventId(null);
        }}
        eventId={selectedEventId}
        currentUser={user}
        onStatusChange={() => setRequestVersion((version) => version + 1)}
      />
    </PlatformPageShell>
  );
}
