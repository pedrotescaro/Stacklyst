'use client';

import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  Lock,
  Search,
  X,
} from 'lucide-react';
import { EnadeStage, RiseTitle } from '@/app/trails/enade/_components/EnadeStage';
import { Pills } from '@/components/Pills';
import { PlatformButton } from '@/components/PlatformButton';
import { ProfileTitle } from '@/components/profile/ProfileIdentity';
import { invalidateCurrentUser } from '@/lib/client/current-user';
import type {
  AchievementProgress,
  ProfileCustomizationState,
  ProfilePreferences,
} from '@/lib/profile-customization';
import { getAchievementInstructions, getLocalizedTitleName } from '@/lib/profile-customization';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { getTitleGoal } from './title-goal';
import styles from './TitlesShowcaseView.module.css';

interface TitlesShowcaseViewProps {
  initialData: ProfileCustomizationState;
  user: { id: string; username: string; avatar_url?: string | null };
}

type FilterType = 'all' | 'owned' | 'unowned' | 'events';

const GROUPS: { category: AchievementProgress['category']; label: [string, string] }[] = [
  { category: 'posts', label: ['Publicações', 'Posts'] },
  { category: 'comments', label: ['Conversas', 'Conversations'] },
  { category: 'community', label: ['Comunidade', 'Community'] },
  { category: 'learning', label: ['Aprendizado', 'Learning'] },
  { category: 'event', label: ['Eventos', 'Events'] },
];

/** The goal already says what to do; limits and dates open below it. */
function Rule({ children }: { children: string }) {
  const { text } = useLocalizedText();
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.rule}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((value) => !value)}
        >
          {text('Como obter', 'How to obtain')}
          <ChevronDown size={18} aria-hidden="true" />
        </button>
      </h3>
      <p id={id} hidden={!open}>
        {children}
      </p>
    </div>
  );
}

export function TitlesShowcaseView({ initialData }: TitlesShowcaseViewProps) {
  const router = useRouter();
  const { isEnglish, text, locale } = useLocalizedText();
  const [preferences, setPreferences] = useState<ProfilePreferences>(initialData.preferences);
  const [version, setVersion] = useState(initialData.version);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [equippingId, setEquippingId] = useState<string | null>(null);
  const saving = useRef(false);
  const searchInput = useRef<HTMLInputElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const filters = useMemo<
    { id: FilterType; label: string; buttonProps: { 'aria-label': string } }[]
  >(
    () => [
      {
        id: 'all',
        label: text('Todos', 'All'),
        buttonProps: { 'aria-label': text('Todos os títulos', 'All titles') },
      },
      {
        id: 'owned',
        label: text('Seus', 'Unlocked'),
        buttonProps: { 'aria-label': text('Você possui', 'You own') },
      },
      {
        id: 'unowned',
        label: text('A conquistar', 'Locked'),
        buttonProps: { 'aria-label': text('Você não possui', 'You do not own') },
      },
      {
        id: 'events',
        label: text('Eventos', 'Events'),
        buttonProps: { 'aria-label': text('Títulos de eventos', 'Event titles') },
      },
    ],
    [text]
  );

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    []
  );

  const achievements = initialData.achievements;
  const events = initialData.catalog.events;
  const unlockedCount = achievements.filter((item) => item.unlocked).length;
  const equippedTitle = achievements.find((item) => item.id === preferences.equippedTitleId);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ message, type });
    toastTimer.current = setTimeout(() => setToast(null), 4500);
  };

  const handleEquipTitle = async (achievementId: string | null) => {
    if (saving.current) return;
    if (achievementId && !achievements.some((item) => item.id === achievementId && item.unlocked))
      return;
    saving.current = true;
    const previousPreferences = preferences;
    const nextPreferences = { ...preferences, equippedTitleId: achievementId };
    const title = achievements.find((item) => item.id === achievementId);
    setPreferences(nextPreferences);
    setEquippingId(achievementId || preferences.equippedTitleId);
    try {
      const response = await fetch('/api/profile/customization', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ version, preferences: nextPreferences }),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(
          response.status === 409
            ? text(
                'Seu perfil mudou em outra aba. Recarregue a página antes de escolher outro título.',
                'Your profile changed in another tab. Reload the page before choosing another title.'
              )
            : result.message ||
                text(
                  'Não foi possível salvar o título. Tente novamente.',
                  'Could not save title. Please try again.'
                )
        );
      if (typeof result.version === 'number') setVersion(result.version);
      if (result.preferences) setPreferences(result.preferences);
      invalidateCurrentUser();
      window.dispatchEvent(new Event('stacklyst:profile-customization'));
      router.refresh();
      showToast(
        title
          ? isEnglish
            ? `Title “${getLocalizedTitleName(title, true)}” equipped on your profile.`
            : `Título “${title.name}” equipado no seu perfil.`
          : text('Título removido do perfil.', 'Title removed from profile.')
      );
    } catch (failure) {
      setPreferences(previousPreferences);
      showToast(
        failure instanceof Error
          ? failure.message
          : text(
              'Não foi possível salvar o título. Tente novamente.',
              'Could not save title. Please try again.'
            ),
        'error'
      );
    } finally {
      saving.current = false;
      setEquippingId(null);
    }
  };

  const filteredAchievements = useMemo(
    () =>
      achievements.filter((item) => {
        if (filter === 'owned' && !item.unlocked) return false;
        if (filter === 'unowned' && item.unlocked) return false;
        if (filter === 'events' && item.category !== 'event') return false;
        const query = searchQuery.trim().toLocaleLowerCase();
        if (!query) return true;
        const instructions = getAchievementInstructions(
          item,
          events,
          achievements,
          undefined,
          isEnglish
        );
        const localizedName = getLocalizedTitleName(item, isEnglish);
        const goal = getTitleGoal(item.requirement, events, isEnglish) ?? '';
        return [
          item.name,
          localizedName,
          goal,
          instructions.flavorText,
          instructions.howToObtain,
        ].some((value) => value.toLocaleLowerCase().includes(query));
      }),
    [achievements, events, searchQuery, filter, isEnglish]
  );

  const renderTitle = (achievement: AchievementProgress) => {
    const instructions = getAchievementInstructions(
      achievement,
      events,
      achievements,
      undefined,
      isEnglish
    );
    const name = isEnglish ? getLocalizedTitleName(achievement, true) : achievement.name;
    const goal = getTitleGoal(achievement.requirement, events, isEnglish);
    const isEquipped = preferences.equippedTitleId === achievement.id;
    const target = achievement.requirement.target;
    const progress = Math.max(0, Math.min(achievement.progress, target));
    const inProgress = !achievement.unlocked && !instructions.isUnavailable && target > 1;
    return (
      <article
        key={achievement.id}
        className={styles.card}
        data-owned={achievement.unlocked}
        aria-label={`${text('Título', 'Title')} ${name}`}
      >
        <div className={styles.plate}>
          <ProfileTitle title={achievement} className={styles.badge} />
        </div>
        <p className={styles.goal}>{goal ?? instructions.flavorText}</p>
        <Rule>{instructions.howToObtain}</Rule>
        {inProgress && (
          <div className={styles.progress}>
            <span
              className={styles.progressBar}
              style={{ '--part': progress / target } as CSSProperties}
              aria-hidden="true"
            />
            <p>
              <span>
                {progress.toLocaleString(locale)} {text('de', 'of')} {target.toLocaleString(locale)}
              </span>
              <span>
                {text('Faltam', 'Remaining:')} {(target - progress).toLocaleString(locale)}
              </span>
            </p>
          </div>
        )}
        <div className={styles.foot}>
          <div className={styles.status}>
            {achievement.unlocked ? (
              <CircleCheck size={20} aria-hidden="true" />
            ) : (
              <Lock size={18} aria-hidden="true" />
            )}
            <div>
              <p>
                {achievement.unlocked
                  ? text('Você possui', 'Unlocked')
                  : text('Você não possui', 'Locked')}
              </p>
              {!achievement.unlocked && instructions.isUnavailable && (
                <p>{text('Indisponível para obter', 'Unavailable to unlock')}</p>
              )}
            </div>
          </div>
          {achievement.unlocked && (
            <div className={styles.actions}>
              {isEquipped && (
                <span className={styles.inUse}>
                  <Check size={16} strokeWidth={3} aria-hidden="true" />
                  {text('Em uso', 'Equipped')}
                </span>
              )}
              <PlatformButton
                variant="neutral"
                disabled={equippingId !== null}
                className={styles.equip}
                onClick={() => void handleEquipTitle(isEquipped ? null : achievement.id)}
                aria-label={
                  isEquipped
                    ? text('Retirar', 'Remove')
                    : `${text('Usar título', 'Equip title')} ${name}`
                }
              >
                {equippingId === achievement.id
                  ? text('Salvando…', 'Saving…')
                  : isEquipped
                    ? text('Retirar', 'Remove')
                    : text('Usar título', 'Equip title')}
              </PlatformButton>
            </div>
          )}
        </div>
      </article>
    );
  };

  const mood = toast
    ? toast.type === 'error'
      ? 'oops'
      : 'happy'
    : filteredAchievements.length
      ? 'idle'
      : 'prompt';

  return (
    <section className={styles.surface} aria-label={text('Coleção de títulos', 'Title collection')}>
      <header className={styles.header}>
        <button
          type="button"
          onClick={() => (window.history.length > 1 ? router.back() : router.push('/feed'))}
          aria-label={text('Voltar', 'Back')}
          className={styles.iconButton}
        >
          <ArrowLeft size={21} aria-hidden="true" />
        </button>
        <EnadeStage
          mood={mood}
          sign={
            <div key={equippedTitle?.id ?? 'none'} className={styles.sign}>
              {equippedTitle ? (
                <>
                  <span className="sr-only">{text('No seu perfil:', 'On your profile:')}</span>
                  <ProfileTitle title={equippedTitle} className={styles.signTitle} />
                </>
              ) : (
                <p>
                  {unlockedCount
                    ? text('Escolha um título', 'Choose a title')
                    : text('Seu primeiro título vem aqui', 'Your first title goes here')}
                </p>
              )}
            </div>
          }
        >
          <RiseTitle>{text('Títulos', 'Titles')}</RiseTitle>
          <p className={styles.lead}>
            {text('Conquiste e mostre no seu perfil.', 'Earn them and show one on your profile.')}
          </p>
          <div className={styles.collection}>
            <p>
              {unlockedCount} {text('de', 'of')} {achievements.length}{' '}
              {text('títulos conquistados', 'titles unlocked')}
            </p>
            <span
              className={styles.collectionBar}
              style={
                { '--part': unlockedCount / Math.max(1, achievements.length) } as CSSProperties
              }
              aria-hidden="true"
            />
          </div>
          <div className={styles.links}>
            <Link href="/personalize?section=identity">
              {text('Personalizar perfil', 'Customize profile')}
            </Link>
            <Link href="/certificates">{text('Certificados', 'Certificates')}</Link>
          </div>
        </EnadeStage>
      </header>

      <div className={styles.controls}>
        <Pills
          label={text('Filtrar títulos', 'Filter titles')}
          value={filter}
          options={filters}
          onChange={setFilter}
          className={styles.filters}
        />
        <div className={styles.search}>
          <Search size={19} aria-hidden="true" />
          <input
            ref={searchInput}
            type="search"
            aria-label={text('Buscar títulos', 'Search titles')}
            placeholder={text('Buscar por título ou hashtag', 'Search by title or hashtag')}
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              aria-label={text('Limpar busca', 'Clear search')}
              className={styles.iconButton}
              onClick={() => {
                setSearchQuery('');
                searchInput.current?.focus();
              }}
            >
              <X size={18} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {GROUPS.map(({ category, label }) => {
        const items = filteredAchievements.filter((item) => item.category === category);
        if (!items.length) return null;
        const all = achievements.filter((item) => item.category === category);
        return (
          <section key={category} className={styles.group} aria-labelledby={`titles-${category}`}>
            <div className={styles.groupHead}>
              <h2 id={`titles-${category}`}>{text(...label)}</h2>
              <p>
                {all.filter((item) => item.unlocked).length} {text('de', 'of')} {all.length}
              </p>
            </div>
            <div className={styles.grid}>{items.map(renderTitle)}</div>
          </section>
        );
      })}

      {!filteredAchievements.length && (
        <div className={styles.empty} role="status">
          <h2>{text('Nenhum título encontrado', 'No titles found')}</h2>
          <p>{text('Tente outro nome ou hashtag.', 'Try another name or hashtag.')}</p>
          <PlatformButton
            onClick={() => {
              setSearchQuery('');
              setFilter('all');
            }}
          >
            {text('Limpar filtros', 'Clear filters')}
          </PlatformButton>
        </div>
      )}
      {toast && (
        <div
          className={styles.toast}
          data-type={toast.type}
          role={toast.type === 'error' ? 'alert' : 'status'}
        >
          {toast.type === 'success' ? (
            <CircleCheck size={22} aria-hidden="true" />
          ) : (
            <CircleAlert size={22} aria-hidden="true" />
          )}
          <p>{toast.message}</p>
          <button
            type="button"
            aria-label={text('Fechar aviso', 'Close notification')}
            onClick={() => setToast(null)}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
