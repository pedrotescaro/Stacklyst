'use client';

import { type ComponentProps, useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { PlatformButton } from '@/components/PlatformButton';
import { PlatformPageHeader } from '@/components/PlatformPageHeader';
import { PlatformDialog } from '@/components/PlatformDialog';
import { UnderlineTabs } from '@/components/Pills';
import { StateMessage, ErrorState } from '@/components/motion/EmptyState';
import {
  ArrowLeft,
  AtSign,
  Bell,
  Heart,
  LoaderCircle,
  MessageCircle,
  Mail,
  Smile,
  Swords,
  CalendarDays,
  BriefcaseBusiness,
  CircleCheck,
  Trophy,
  ClipboardCheck,
  Trash2,
  UserRoundPlus,
} from 'lucide-react';
import { Sidebar } from '@/components/Sidebar';
import { AuthorAvatar } from '@/components/AuthorAvatar';
import { ProfileFlag, ProfileName, ProfileTitle } from '@/components/profile/ProfileIdentity';
import { FeedRightSidebar } from '@/components/FeedRightSidebar';
import { getCurrentUser } from '@/lib/client/current-user';
import { getAuthorDisplayName, readProfileIdentity } from '@/lib/profile-style';
import { getLocalizedTitleName } from '@/lib/profile-customization';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import styles from './notifications.module.css';

interface NotificationActor {
  username: string;
  avatar_url?: string | null;
  avatar_config?: unknown;
}

interface NotificationItem {
  id: string;
  type: string;
  source_type?: string;
  resource_type?: string | null;
  title: string;
  content: string;
  link: string | null;
  is_read: boolean;
  created_at: string;
  actor?: NotificationActor | null;
}

type Viewer = ComponentProps<typeof Sidebar>['user'];
type NotificationTab = 'all' | 'likes' | 'replies' | 'followers' | 'mentions' | 'priority';
const notifyChanged = () => window.dispatchEvent(new Event('stacklyst:notifications-changed'));
const unreadBackgrounds = { light: '#f1f1f1', dark: '#0e0e0e' };

function notificationIcon(item: NotificationItem) {
  if (item.resource_type === 'MESSAGE' || item.link === '/messages') return Mail;
  if (item.resource_type === 'PROFILE_ACHIEVEMENT') return Trophy;
  switch (item.source_type ?? item.type) {
    case 'LIKE':
      return Heart;
    case 'REACTION':
      return Smile;
    case 'ANSWER':
    case 'COMMENT':
      return MessageCircle;
    case 'FOLLOW':
      return UserRoundPlus;
    case 'MENTION':
      return AtSign;
    case 'XP':
    case 'LEVEL_UP':
    case 'XP_MILESTONE':
      return Trophy;
    case 'QUIZ_CORRECT':
      return CircleCheck;
    case 'DUEL':
    case 'DUEL_REQUEST':
    case 'DUEL_CHALLENGE':
    case 'DUEL_RESULT':
    case 'DUEL_ACCEPTED':
    case 'DUEL_REJECTED':
      return Swords;
    case 'JOB_APPLICATION_UPDATE':
      return BriefcaseBusiness;
    case 'EVENT_START':
      return CalendarDays;
    case 'EVALUATION_COMPLETED':
    case 'EVALUATOR_APPROVED':
    case 'EVALUATOR_REJECTED':
      return ClipboardCheck;
    default:
      return Bell;
  }
}

export default function NotificationsPage() {
  const router = useRouter();
  const { text, isEnglish } = useLocalizedText();
  const [user, setUser] = useState<Viewer>(null);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [reload, setReload] = useState(0);
  const [activeTab, setActiveTab] = useState<NotificationTab>('all');
  const [deleting, setDeleting] = useState<string | null>(null);
  const [confirmDeleteAll, setConfirmDeleteAll] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const deleteAllButton = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const currentFilter = useRef<HTMLButtonElement>(null);
  // The trigger is disabled after clearing the inbox. Wait until the native
  // modal has actually unmounted before focusing a control outside it.
  const handleConfirmTitle = useCallback((node: HTMLHeadingElement | null) => {
    if (node || !deleteAllButton.current?.disabled) return;
    queueMicrotask(() => {
      if (document.activeElement === document.body)
        currentFilter.current?.focus({ preventScroll: true });
    });
  }, []);
  const list = useRef<HTMLUListElement>(null);
  const focusIndex = useRef<number | null>(null);
  useEffect(() => {
    if (deleting || focusIndex.current === null) return;
    const index = focusIndex.current;
    focusIndex.current = null;
    if (document.activeElement !== document.body) return;
    const rows = list.current?.children;
    const row = rows?.[Math.min(index, rows.length - 1)];
    const target = row?.querySelector<HTMLElement>('a,button') ?? currentFilter.current;
    target?.focus({ preventScroll: true });
  }, [deleting]);
  const deletingAll = deleting === 'all';

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    setLoading(true);
    setLoadError(false);

    async function fetchPageData() {
      try {
        const [userData, response] = await Promise.all([
          getCurrentUser<Viewer>(),
          fetch('/api/notifications', { signal: controller.signal, cache: 'no-store' }),
        ]);
        if (!userData) {
          router.replace('/login');
          return;
        }
        if (!active) return;
        setUser(userData);
        if (!response.ok) throw new Error('Notifications unavailable');
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error('Invalid notifications');
        if (active) setNotifications(data);
      } catch (error) {
        if (active && (error as Error).name !== 'AbortError') setLoadError(true);
      } finally {
        if (active) setLoading(false);
      }
    }
    void fetchPageData();
    return () => {
      active = false;
      controller.abort();
    };
  }, [router, reload]);

  const markAllAsRead = useCallback(async () => {
    try {
      const response = await fetch('/api/notifications', { method: 'POST' });
      if (response.ok) {
        setNotifications((previous) => previous.map((item) => ({ ...item, is_read: true })));
        notifyChanged();
      }
    } catch {
      // Reading can be retried on the next visit without interrupting the list.
    }
  }, []);

  useEffect(() => {
    if (!notifications.some((item) => !item.is_read)) return;
    const timer = setTimeout(() => void markAllAsRead(), 3000);
    return () => clearTimeout(timer);
  }, [notifications, markAllAsRead]);

  async function deleteNotifications(id?: string) {
    if (deleting) return;
    setDeleting(id ?? 'all');
    setActionError(null);
    try {
      const response = await fetch(
        id ? `/api/notifications/${encodeURIComponent(id)}` : '/api/notifications',
        { method: 'DELETE' }
      );
      if (!response.ok) throw new Error('Deletion failed');
      setNotifications((previous) => (id ? previous.filter((item) => item.id !== id) : []));
      setAnnouncement(
        id
          ? text('Notificação excluída.', 'Notification deleted.')
          : text('Todas as notificações foram excluídas.', 'All notifications deleted.')
      );
      setConfirmDeleteAll(false);
      notifyChanged();
    } catch {
      setActionError(
        text(
          'Não foi possível excluir. Tente novamente.',
          'Could not delete notifications. Try again.'
        )
      );
    } finally {
      setDeleting(null);
    }
  }

  const tabs = [
    { id: 'all', label: text('Todas', 'All') },
    { id: 'likes', label: text('Curtidas', 'Likes') },
    { id: 'replies', label: text('Respostas', 'Replies') },
    { id: 'followers', label: text('Seguidores', 'Followers') },
    { id: 'mentions', label: text('Menções', 'Mentions') },
    { id: 'priority', label: text('Prioridade', 'Priority') },
  ] as const;

  const filtered = notifications.filter((item) => {
    const type = item.source_type ?? item.type;
    if (activeTab === 'likes') return type === 'LIKE' || type === 'REACTION';
    if (activeTab === 'replies') return type === 'COMMENT' || type === 'ANSWER';
    if (activeTab === 'followers') return type === 'FOLLOW';
    if (activeTab === 'mentions') return type === 'MENTION';
    if (activeTab === 'priority')
      return ['ANSWER', 'DUEL', 'JOB_APPLICATION_UPDATE'].includes(item.type);
    return true;
  });

  function formatTimeAgo(dateString: string) {
    const minutes = Math.max(0, Math.floor((Date.now() - new Date(dateString).getTime()) / 60000));
    if (minutes < 1) return text('Agora mesmo', 'Just now');
    if (minutes < 60) return text(`Há ${minutes} min`, `${minutes}m ago`);
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return text(`Há ${hours} ${hours === 1 ? 'hora' : 'horas'}`, `${hours}h ago`);
    const days = Math.floor(hours / 24);
    return text(`Há ${days} ${days === 1 ? 'dia' : 'dias'}`, `${days}d ago`);
  }

  function actorAction(item: NotificationItem) {
    switch (item.source_type ?? item.type) {
      case 'FOLLOW':
        return text('seguiu você', 'followed you');
      case 'LIKE':
        return text('curtiu sua postagem', 'liked your post');
      case 'REACTION':
        return text('reagiu à sua postagem', 'reacted to your post');
      case 'COMMENT':
      case 'ANSWER':
        return item.resource_type === 'MESSAGE' || item.link === '/messages'
          ? text('enviou uma mensagem', 'sent you a message')
          : text('respondeu à sua postagem', 'replied to your post');
      case 'MENTION':
        return text('mencionou você', 'mentioned you');
      case 'DUEL_REQUEST':
      case 'DUEL_CHALLENGE':
        return text('desafiou você para um duelo', 'challenged you to a duel');
      case 'DUEL_ACCEPTED':
        return text('aceitou seu desafio', 'accepted your challenge');
      case 'DUEL_REJECTED':
        return text('recusou seu desafio', 'declined your challenge');
      default:
        return null;
    }
  }

  function notificationCopy(item: NotificationItem) {
    if (!isEnglish) return item;
    // Dynamic names and job details come from the existing Portuguese API.
    if (item.resource_type === 'PROFILE_ACHIEVEMENT') {
      const name = item.content.match(
        /^Você conquistou (.+)\. Abra Minhas Conquistas para equipar\.$/
      )?.[1];
      return {
        title: 'New achievement unlocked',
        content:
          name && name !== 'um novo título'
            ? `You earned ${getLocalizedTitleName(name, true)}. Open My achievements to equip it.`
            : 'Open My achievements to equip your new title.',
      };
    }
    if (item.resource_type === 'EVALUATOR_APPLICATION')
      return {
        title: 'New evaluator application',
        content: 'Check the requirements, motivation and technologies in the admin panel.',
      };
    if (item.resource_type === 'DUEL_REVIEW')
      return {
        title: 'A duel is waiting for your review',
        content: 'Open your queue to compare solutions and publish your review.',
      };
    switch (item.source_type ?? item.type) {
      case 'FOLLOW':
        return { title: 'New follower', content: 'Someone followed you.' };
      case 'MENTION':
        return { title: 'New mention', content: 'Someone mentioned you.' };
      case 'REACTION':
        return { title: 'New reaction', content: 'Someone reacted to your post.' };
      case 'LIKE':
        return { title: 'New like', content: 'Someone liked your post.' };
      case 'COMMENT':
      case 'ANSWER':
        return item.resource_type === 'MESSAGE' || item.link === '/messages'
          ? { title: 'New message', content: 'You received a message in Chat.' }
          : { title: 'New reply', content: 'Someone replied to your post.' };
      case 'LEVEL_UP':
        return { title: 'Level up', content: 'You reached a new level.' };
      case 'QUIZ_CORRECT':
        return {
          title: 'Correct answer',
          content: 'You earned XP for answering a quiz correctly.',
        };
      case 'XP_MILESTONE':
      case 'XP':
        return { title: 'XP achievement', content: 'You reached a new XP milestone.' };
      case 'DUEL_RESULT':
        return { title: 'Duel result', content: 'The result of a duel has been updated.' };
      case 'DUEL_REQUEST':
      case 'DUEL_CHALLENGE':
        return { title: 'New challenge', content: 'A new duel is available.' };
      case 'DUEL_ACCEPTED':
        return { title: 'Challenge accepted', content: 'Your opponent accepted your challenge.' };
      case 'DUEL_REJECTED':
        return { title: 'Challenge declined', content: 'Your opponent declined your challenge.' };
      case 'DUEL':
        return { title: 'Duel update', content: 'A duel has a new update for you.' };
      case 'JOB_APPLICATION_UPDATE': {
        if (item.link === '/jobs')
          return {
            title: 'Job no longer available',
            content: 'This listing has been removed. Explore other openings.',
          };
        const statuses: Record<string, string> = {
          Inscrito: 'Applied',
          'Em análise': 'Under review',
          'Desafio técnico': 'Technical challenge',
          Entrevista: 'Interview',
          Aprovado: 'Accepted',
          Recusado: 'Rejected',
        };
        return {
          title: item.title.replace(/^Candidatura: /, 'Application: '),
          content: item.content
            .replace(
              /\. (Inscrito|Em análise|Desafio técnico|Entrevista|Aprovado|Recusado)(?= · |\. )/,
              (_, status) => '. ' + statuses[status]
            )
            .replace(
              /Veja sua etapa e o feedback da empresa\.$/,
              'Check your stage and the company’s feedback.'
            ),
        };
      }
      case 'EVALUATOR_APPROVED':
        return {
          title: 'Evaluator application approved',
          content:
            'You can now review duels in your technologies. Open your evaluation queue to get started.',
        };
      case 'EVALUATOR_REJECTED':
        return {
          title: 'Evaluator application reviewed',
          content: 'Your application was not approved. Read the decision before applying again.',
        };
      case 'EVALUATION_COMPLETED':
        return {
          title: 'Evaluation complete',
          content: 'Open the duel to check your scores and feedback.',
        };
      case 'EVENT_START':
        return { title: 'Event starting', content: 'An event is starting now.' };
      default:
        return item;
    }
  }

  return (
    <div
      data-testid="notifications-shell"
      className="dd-platform-shell dd-platform-shell--fullscreen"
    >
      <Sidebar user={user} />
      <div className="dd-platform-body mx-auto flex w-full min-w-0 flex-grow items-start justify-center xl:max-w-[1480px] 2xl:max-w-[1600px] xl:justify-start">
        <main
          data-testid="primary-column"
          className={`dd-platform-main flex min-h-screen w-full min-w-0 max-w-[720px] xl:max-w-[820px] 2xl:max-w-[920px] flex-grow flex-col border-r border-dd-border/80 bg-dd-bg pb-24 md:pb-8 ${styles.main}`}
        >
          <PlatformPageHeader
            title={text('Notificações', 'Notifications')}
            back={
              <button
                type="button"
                aria-label={text('Voltar', 'Back')}
                className={styles.iconButton}
                onClick={() => {
                  if (window.history.length > 1) router.back();
                  else router.push('/feed');
                }}
              >
                <ArrowLeft size={22} aria-hidden="true" />
              </button>
            }
            actions={
              <button
                ref={deleteAllButton}
                type="button"
                className={`${styles.iconButton} ${styles.deleteAll}`}
                disabled={loading || !!deleting || notifications.length === 0}
                aria-label={text('Excluir todas as notificações', 'Delete all notifications')}
                title={text('Excluir todas as notificações', 'Delete all notifications')}
                aria-haspopup="dialog"
                onClick={() => {
                  setActionError(null);
                  setConfirmDeleteAll(true);
                }}
              >
                <Trash2 size={18} aria-hidden="true" />
                <span>{text('Excluir todas', 'Delete all')}</span>
              </button>
            }
          >
            <UnderlineTabs
              filters
              className={styles.filters}
              label={text('Filtrar notificações', 'Filter notifications')}
              value={activeTab}
              options={tabs.map((tab) => ({
                ...tab,
                ref: tab.id === activeTab ? currentFilter : undefined,
              }))}
              onChange={setActiveTab}
            />
          </PlatformPageHeader>

          {actionError && !confirmDeleteAll && (
            <p role="alert" className={styles.error}>
              {actionError}
            </p>
          )}
          <p className="sr-only" role="status">
            {announcement}
          </p>
          {loading ? (
            <div
              role="status"
              aria-label={text('Carregando notificações', 'Loading notifications')}
            >
              {[0, 1, 2, 3, 4, 5].map((row) => (
                <div key={row} className={styles.item} aria-hidden="true">
                  <span className={styles.systemAvatar} />
                  <span className={styles.skeleton} />
                </div>
              ))}
            </div>
          ) : loadError ? (
            <ErrorState
              title={text(
                'Não foi possível carregar as notificações.',
                'Could not load notifications.'
              )}
              description={text('Tente de novo em alguns instantes.', 'Try again in a moment.')}
              onRetry={() => setReload((value) => value + 1)}
            />
          ) : filtered.length === 0 ? (
            <StateMessage
              title={text('Nenhuma notificação por aqui', 'No notifications here')}
              description={
                activeTab === 'all'
                  ? text(
                      'Suas próximas interações aparecem aqui.',
                      'Your next interactions will appear here.'
                    )
                  : text(
                      'Não há notificações nesta categoria.',
                      'There are no notifications in this category.'
                    )
              }
            />
          ) : (
            <ul
              ref={list}
              className={styles.list}
              aria-label={text('Notificações recebidas', 'Received notifications')}
            >
              {filtered.map((item, index) => {
                const Icon = notificationIcon(item);
                const actor = item.actor;
                const identity = readProfileIdentity(actor?.avatar_config);
                const backgrounds = item.is_read ? undefined : unreadBackgrounds;
                const copy = notificationCopy(item);
                const action = actor ? actorAction(item) : null;
                const detail = (
                  <>
                    <p className={styles.summary}>
                      {actor && (
                        <>
                          <span className={styles.identity}>
                            <ProfileName
                              config={actor.avatar_config}
                              backgrounds={backgrounds}
                              className={styles.actorName}
                            >
                              {getAuthorDisplayName(actor)}
                            </ProfileName>
                            {identity.flags?.map((flag) => (
                              <ProfileFlag code={flag} key={flag} />
                            ))}
                            <ProfileTitle title={identity.title} />
                          </span>{' '}
                        </>
                      )}
                      {action ?? (actor ? copy.title : <strong>{copy.title}</strong>)}
                    </p>
                    {!action && <p className={styles.content}>{copy.content}</p>}
                    <div className={styles.meta}>
                      <time dateTime={item.created_at}>{formatTimeAgo(item.created_at)}</time>
                      {!item.is_read && (
                        <span className={styles.unread}>{text('Não lida', 'Unread')}</span>
                      )}
                    </div>
                  </>
                );
                return (
                  <motion.li
                    layout={reduced ? false : 'position'}
                    layoutDependency={notifications.length}
                    transition={{ layout: { duration: 0.22, ease: [0.16, 1, 0.3, 1] } }}
                    key={item.id}
                    className={styles.item}
                    data-unread={!item.is_read || undefined}
                  >
                    {actor ? (
                      <Link
                        href={`/profile/${encodeURIComponent(actor.username)}`}
                        className={styles.avatarLink}
                        aria-label={text(
                          `Ver perfil de @${actor.username}`,
                          `View @${actor.username}'s profile`
                        )}
                      >
                        <AuthorAvatar {...actor} size="lg" className={styles.avatar} />
                        <span className={styles.typeIcon} aria-hidden="true">
                          <Icon size={14} strokeWidth={2.4} />
                        </span>
                      </Link>
                    ) : (
                      <span className={styles.systemAvatar}>
                        <Icon size={21} aria-hidden="true" />
                      </span>
                    )}
                    {item.link ? (
                      <Link href={item.link} className={styles.detail}>
                        {detail}
                      </Link>
                    ) : (
                      <div className={styles.detail}>{detail}</div>
                    )}
                    <button
                      type="button"
                      className={`${styles.iconButton} ${styles.deleteItem}`}
                      disabled={!!deleting}
                      aria-label={text(
                        `Excluir notificação: ${item.title}${actor ? ` de @${actor.username}` : ''}`,
                        `Delete notification: ${copy.title}${actor ? ` from @${actor.username}` : ''}`
                      )}
                      onClick={(event) => {
                        if (document.activeElement === event.currentTarget)
                          focusIndex.current = index;
                        void deleteNotifications(item.id);
                      }}
                    >
                      {deleting === item.id ? (
                        <LoaderCircle
                          size={20}
                          className="animate-spin motion-reduce:animate-none"
                          aria-hidden="true"
                        />
                      ) : (
                        <Trash2 size={17} aria-hidden="true" />
                      )}
                    </button>
                  </motion.li>
                );
              })}
            </ul>
          )}
        </main>
        <FeedRightSidebar user={user} />
      </div>
      <AnimatePresence>
        {confirmDeleteAll && (
          <PlatformDialog
            titleId="notifications-confirm-title"
            descriptionId="notifications-confirm-description"
            className={styles.dialog}
            busy={deletingAll}
            returnFocusRef={deleteAllButton}
            onClose={() => setConfirmDeleteAll(false)}
          >
            <h2
              ref={handleConfirmTitle}
              id="notifications-confirm-title"
              className={styles.dialogTitle}
            >
              {text('Excluir todas as notificações?', 'Delete all notifications?')}
            </h2>
            <p id="notifications-confirm-description" className={styles.dialogDescription}>
              {text(
                'Isso apaga todas as notificações da sua conta, inclusive as de outras categorias. Essa ação não pode ser desfeita.',
                'This deletes every notification in your account, including other categories. This cannot be undone.'
              )}
            </p>
            {actionError && (
              <p className={styles.error} role="alert">
                {actionError}
              </p>
            )}
            <div className={styles.dialogActions}>
              <PlatformButton
                data-dialog-initial-focus
                disabled={deletingAll}
                onClick={() => setConfirmDeleteAll(false)}
              >
                {text('Cancelar', 'Cancel')}
              </PlatformButton>
              <PlatformButton
                variant="danger"
                disabled={deletingAll}
                onClick={() => void deleteNotifications()}
              >
                {deletingAll
                  ? text('Excluindo…', 'Deleting…')
                  : text('Excluir todas', 'Delete all')}
              </PlatformButton>
            </div>
          </PlatformDialog>
        )}
      </AnimatePresence>
    </div>
  );
}
