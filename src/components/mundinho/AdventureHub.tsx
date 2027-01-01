'use client';

import { useLocalizedText } from '../../i18n/useLocalizedText';
import { translateMundinho } from '../../lib/mundinho/i18n';
import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { ArrowLeft, Check, Sparkles, Swords, Volume2, VolumeX } from 'lucide-react';
import {
  CREATURES,
  DEFAULT_AVATAR,
  LANGUAGES,
  LANGUAGE_NAMES,
  levelProgress,
  type AdventureAction,
  type AdventureState,
  type AdventureTransport,
  type Avatar,
  type Course,
} from '../../lib/mundinho/types';
import { canChallengeCreature, SKILL_CHALLENGE, SKILLS } from '../../lib/mundinho/rules';
import { POTION_HEAL } from '../../lib/mundinho/potions';
import { BattleAudio } from '../../lib/mundinho/battleAudio';
import { CodeBattle } from './CodeBattle';
import { BattleEffects, CREATURE_ELEMENTS } from './BattleEffects';
import { HitSpark } from './BattleHit';
import { QuizChallenge } from './QuizChallenge';
import { SKILL_ICONS } from './skillIcons';
import { PotionMenu, potionTotal } from './PotionBag';
import { AdventureHome } from './AdventureHome';
import { Wardrobe, type WardrobeCategory } from './Wardrobe';
import { WORLD } from '../../lib/mundinho/world';
import { GameIcon } from '../GameIcon';
import { Coin, PixelAvatar, PixelCreature } from './PixelArt';
import './mundinho.css';
import './battle-ui.css';
import { adventureAsset } from './assets';
import { PixelMeter } from './PixelMeter';
import {
  EQUIPMENT,
  equipmentStats,
  equipmentBonusLabel,
  hasBugHunterTitle,
  BUG_HUNTER_TITLE_ID,
} from '../../lib/mundinho/equipment';
import { RetroTransition, useRetroTransition, type RetroTransitionKind } from './RetroTransition';
import { Store } from './Store';
import { TopUp, Wallet } from './Wallet';
import { EquipmentSprite } from './EquipmentSprite';
import { MultiplayerArena } from './MultiplayerArena';
import type { ArenaInvitation, ArenaState, ArenaTransport } from '../../lib/mundinho/arena-types';

import { VeilBoss } from './VeilBoss';
const World = lazy(() => import('./World'));
/** The three skills, then "Usar poções", which opens the potion picker. */
const POTION_ACTION = SKILLS.length;
const BATTLE_ACTIONS = SKILLS.length + 1;

type View =
  | 'boss'
  | 'home'
  | 'world'
  | 'arena'
  | 'battle'
  | 'avatar'
  | 'wallet'
  | 'store'
  | 'inventory'
  | 'recharge'
  | 'missions'
  | 'profile';

/** Shown at zero until the player's data arrives. */
const EMPTY_MISSIONS = [
  { id: 'activity', name: 'Conclua uma lição de aprendizagem', target: 1, reward: 20 },
  { id: 'answers', name: 'Acerte 5 questões de código', target: 5, reward: 15 },
  { id: 'battle', name: 'Vença uma batalha de conceitos', target: 1, reward: 20 },
].map((mission) => ({ ...mission, progress: 0, claimed: false }));

const TITLES: Record<View, string> = {
  boss: 'Guardião da Fenda',
  home: 'Trilhas de aprendizagem',
  world: 'Meu Mundinho',
  arena: 'Arena multiplayer',
  battle: 'Batalha de Conceitos',
  avatar: 'Armário',
  wallet: 'Moedas',
  store: 'Loja',
  inventory: 'Meu inventário',
  recharge: 'Recarga',
  missions: 'Missões Diárias',
  profile: 'Perfil de Aventureiro',
};

const TITLES_EN: Record<View, string> = {
  boss: 'Rift Guardian',
  home: 'Learning trails',
  world: 'My World',
  arena: 'Multiplayer arena',
  battle: 'Concept Battle',
  avatar: 'Wardrobe',
  wallet: 'Coins',
  store: 'Store',
  inventory: 'My inventory',
  recharge: 'Top up',
  missions: 'Daily Missions',
  profile: 'Adventurer Profile',
};

export function AdventureHub({
  transport,
  courses,
  onCourse,
  onEnade,
  assetBase = '/assets/mundinho',
  soundPreference,
  onSoundPreferenceChange,
  languagePreference,
  onLanguageChange,
}: {
  transport: AdventureTransport;
  courses: Course[];
  onCourse: (language?: string) => void;
  /** Opens the ENADE practice exams; the card is hidden where they are unavailable. */
  onEnade?: () => void;
  assetBase?: string;
  soundPreference?: boolean;
  onSoundPreferenceChange?: (enabled: boolean) => void;
  languagePreference?: (typeof LANGUAGES)[number];
  onLanguageChange?: (language: (typeof LANGUAGES)[number]) => void;
}) {
  const { text, language: uiLanguage } = useLocalizedText();
  const m = useCallback((value: string) => translateMundinho(value, uiLanguage), [uiLanguage]);
  const [data, setData] = useState<AdventureState | null>(null);
  const [view, setView] = useState<View>('home');
  const [arenaSeed, setArenaSeed] = useState<ArenaState | null>(null);
  const [arenaInvitations, setArenaInvitations] = useState<ArenaInvitation[]>([]);
  const arenaTransport = useCallback<ArenaTransport>(
    async (action) => {
      return (await transport({ type: 'arena', action })) as unknown as ArenaState;
    },
    [transport]
  );
  useEffect(() => {
    if (view === 'arena') return;
    let cancelled = false;
    let querying = false;
    const refreshInvites = async () => {
      if (querying || document.visibilityState !== 'visible') return;
      querying = true;
      try {
        const next = await arenaTransport({ type: 'inbox' });
        if (!cancelled && Array.isArray(next.invitations)) setArenaInvitations(next.invitations);
      } catch {
      } finally {
        querying = false;
      }
    };
    const timer = setInterval(() => void refreshInvites(), 8000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [view, arenaTransport]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [combatPhase, setCombatPhase] = useState('idle');
  const [impact, setImpact] = useState(0);
  const [attackEffect, setAttackEffect] = useState('strike');
  const [incomingDamage, setIncomingDamage] = useState(0);
  const [healing, setHealing] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState(0);
  /** The potion picker, opened by the fourth battle action. */
  const [potionMenu, setPotionMenu] = useState(false);
  const skillButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const [battleAudio] = useState(() => new BattleAudio());
  const [soundEnabled, setSoundEnabled] = useState(true);
  useEffect(() => {
    const sync = () => {
      let enabled = true;
      try {
        enabled = localStorage.getItem('stacklyst-sound') !== 'false';
      } catch {}
      enabled = soundPreference ?? enabled;
      setSoundEnabled(enabled);
      battleAudio.setEnabled(enabled);
    };
    sync();
    window.addEventListener('stacklyst-sound-changed', sync);
    const visibility = () => battleAudio.setForeground(document.visibilityState === 'visible');
    visibility();
    document.addEventListener('visibilitychange', visibility);
    const nativeVisibility = (event: Event) =>
      battleAudio.setForeground(Boolean((event as CustomEvent<boolean>).detail));
    window.addEventListener('mundinho-foreground', nativeVisibility);
    return () => {
      window.removeEventListener('stacklyst-sound-changed', sync);
      document.removeEventListener('visibilitychange', visibility);
      window.removeEventListener('mundinho-foreground', nativeVisibility);
    };
  }, [battleAudio, soundPreference]);
  useEffect(() => () => battleAudio.dispose(), [battleAudio]);
  const toggleBattleSound = () => {
    const enabled = !soundEnabled;
    setSoundEnabled(enabled);
    battleAudio.setEnabled(enabled);
    if (enabled) battleAudio.unlock();
    try {
      localStorage.setItem('stacklyst-sound', String(enabled));
      // Native preferences arrive through the bridge after the tap; do not
      // immediately restore the previous prop while that update is pending.
      if (soundPreference === undefined) window.dispatchEvent(new Event('stacklyst-sound-changed'));
    } catch {}
    onSoundPreferenceChange?.(enabled);
  };

  const [language, setLanguage] = useState<(typeof LANGUAGES)[number]>(
    languagePreference ?? 'PYTHON'
  );
  useEffect(() => {
    if (languagePreference) setLanguage(languagePreference);
  }, [languagePreference]);
  const [creature, setCreature] = useState(CREATURES[0].id);

  // Avatar Editor State
  const [draft, setDraft] = useState<Avatar>(DEFAULT_AVATAR);
  const [category, setCategory] = useState<WardrobeCategory>('skin');
  const [confirm, setConfirm] = useState<string | null>(null);

  const heading = useRef<HTMLHeadingElement>(null);
  const adventureRoot = useRef<HTMLDivElement>(null);
  const { transition, play: playTransition } = useRetroTransition(adventureRoot);
  const pending = useRef(false);
  const stateRevision = useRef(0);
  const worldPosition = useRef({ ...WORLD.spawn });

  const load = useCallback(async () => {
    if (pending.current) return;
    const revision = stateRevision.current;
    try {
      const next = await transport();
      if (pending.current || stateRevision.current !== revision) return;
      setData(next);
      setError('');
    } catch (e) {
      if (pending.current || stateRevision.current !== revision) return;
      setError(
        e instanceof Error
          ? e.message
          : text(
              'Não foi possível carregar o Mundinho. Tente novamente.',
              'Could not load Mundinho. Try again.'
            )
      );
    }
  }, [transport, text]);

  useEffect(() => {
    void load();
    const refresh = () => {
      if (document.visibilityState === 'visible') void load();
    };
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    const timer = setInterval(refresh, 60000);
    return () => {
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
      clearInterval(timer);
    };
  }, [load]);

  const go = (next: View) => {
    battleAudio.setScene(next);
    if (view === 'arena' && next === 'world') worldPosition.current = { x: 600, y: 490 };
    setView(next);
    setError('');
    setNotice('');
    setConfirm(null);
    if (next === 'battle') setSelectedSkill(0);
    setPotionMenu(false);
    if (next === 'avatar' && data) {
      setDraft(data.avatar);
    }
  };

  /**
   * Scene change between the clearing, the arena and the rift: cover the
   * screen with a retro tile wipe, swap the view while it is black, then open
   * on the new scene. Reduced motion swaps immediately.
   */
  const travel = (
    next: View,
    kind: RetroTransitionKind,
    before?: () => void,
    /** Runs once the new view is in place, e.g. to show a notice it would clear. */
    after?: () => void
  ) => {
    playTransition(kind, () => {
      before?.();
      go(next);
      after?.();
    });
  };

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [view]);

  const act = async (action: AdventureAction, success?: string) => {
    if (pending.current) return;
    stateRevision.current++;
    pending.current = true;
    battleAudio.unlock();
    if (action.type === 'battle-skill') battleAudio.play('select');
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const next = await transport(action);
      const answered =
        !next.notice &&
        (action.type === 'battle-answer' ||
          (action.type === 'battle-code' && action.submit && !next.codeRun?.retryable) ||
          ((action.type === 'battle-skill' ||
            action.type === 'battle-skip' ||
            action.type === 'battle-item') &&
            data?.battle?.id === next.battle?.id &&
            (next.battle?.turn ?? 0) > (data?.battle?.turn ?? 0)));
      if (answered && data?.battle && next.battle) {
        const resolvedBattle = next.battle;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const pause = (ms: number) =>
          new Promise((resolve) => setTimeout(resolve, reduced ? 0 : ms));
        const maxHp = data.battle.maxHp ?? data.combatStats?.maxHp ?? 100;
        // The response already confirms the turn. Present its damage/healing at
        // contact while keeping the remaining turn fields locked until recovery.
        const showBattleHealth = (hp: number) =>
          setData((current) => {
            if (!current?.battle || current.battle.id !== resolvedBattle.id) return current;
            return {
              ...current,
              battle: { ...current.battle, enemyHp: resolvedBattle.enemyHp, hp },
            };
          });
        let recoveredHp: number;
        if (action.type === 'battle-item') {
          // Drinking is the turn's action; the creature then counters.
          const healed =
            action.item === 'potion-heal'
              ? Math.max(0, Math.min(POTION_HEAL, maxHp - data.battle.hp))
              : 0;
          recoveredHp = data.battle.hp + healed;
          setImpact(0);
          setHealing(healed);
          battleAudio.play('heal');
          showBattleHealth(recoveredHp);
          setCombatPhase('potion');
          await pause(600);
        } else {
          setImpact(data.battle.enemyHp - next.battle.enemyHp);
          const skill =
            SKILLS.find(
              (item) =>
                item.id === (action.type === 'battle-skill' ? action.skill : data.battle?.skill)
            ) ?? SKILLS[0];
          const landed = next.battle.enemyHp < data.battle.enemyHp;
          setAttackEffect(skill.id);
          setHealing(landed ? Math.max(0, Math.min(maxHp - data.battle.hp, skill.heal)) : 0);
          recoveredHp = Math.max(
            0,
            landed ? Math.min(maxHp, data.battle.hp + skill.heal) : data.battle.hp
          );
          battleAudio.play('attack');
          setCombatPhase('player-attack');
          await pause(350);
          battleAudio.play(landed ? 'hit' : 'miss');
          if (landed && skill.heal > 0) battleAudio.play('heal');
          showBattleHealth(recoveredHp);
          setCombatPhase(landed ? 'enemy-hurt' : 'miss');
          await pause(450);
        }
        const counterDamage = Math.max(0, recoveredHp - next.battle.hp);
        setIncomingDamage(counterDamage);
        if (counterDamage > 0 && next.battle.enemyHp > 0) {
          setCombatPhase('enemy-attack');
          await pause(460);
          battleAudio.play('hurt');
          showBattleHealth(resolvedBattle.hp);
          setCombatPhase('player-hurt');
          await pause(350);
        }
        setCombatPhase(
          next.battle.status === 'won'
            ? 'victory'
            : next.battle.status === 'lost'
              ? 'defeat'
              : 'idle'
        );
      }
      if (answered && next.battle?.status === 'won') battleAudio.play('victory');
      if (answered && next.battle?.status === 'lost') battleAudio.play('defeat');
      if (action.type === 'battle-start') battleAudio.play('encounter');
      if (action.type === 'battle-flee') {
        if (next.battle?.status !== 'fled')
          throw new Error('Não foi possível fugir. Tente novamente.');
        battleAudio.play('flee');
        setCombatPhase('flee');
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
          await new Promise((resolve) => setTimeout(resolve, 600));
        setData(next);
        go('world');
        setCombatPhase('idle');
        return next;
      }
      setData(next);
      if (next.notice) setNotice(next.notice);
      else if (success) setNotice(success);
      return next;
    } catch (e) {
      setError(
        e instanceof Error ? e.message : 'Não foi possível executar a ação. Tente novamente.'
      );
    } finally {
      pending.current = false;
      setBusy(false);
    }
  };

  const xp = levelProgress(data?.totalXp ?? 0);
  const battle = data?.battle;
  const opponent =
    CREATURES.find((c) => c.id === battle?.creature) ??
    CREATURES.find((c) => c.id === creature) ??
    CREATURES[0];
  const equippedAvatar = data?.avatar ?? DEFAULT_AVATAR;
  const combatStats =
    data?.combatStats ?? equipmentStats(data?.inventory ?? [], data?.equipped ?? {});
  const bugHunter = hasBugHunterTitle(data?.inventory ?? [], data?.equipped ?? {});
  const challengeLabel = (kind: string | undefined) =>
    kind === 'concept'
      ? text('Quiz de conceito', 'Concept quiz')
      : kind === 'bug'
        ? text('Encontre o erro', 'Find the bug')
        : text('Exercício de código', 'Code exercise');
  const battleDrop = EQUIPMENT.find((item) => item.id === battle?.drop?.itemId);
  const potionCount = potionTotal(data?.inventory ?? []);
  const choosingSkill =
    view === 'battle' && battle?.status === 'active' && !battle.question && !potionMenu;
  // A resolved turn or a new battle always comes back to the battle actions.
  useEffect(() => setPotionMenu(false), [battle?.id, battle?.turn, battle?.status]);
  useEffect(() => {
    if (!choosingSkill || busy) return;
    const focused = document.activeElement;
    if (!focused || focused === document.body || focused === heading.current)
      skillButtons.current[selectedSkill]?.focus({ preventScroll: true });
  }, [choosingSkill, busy, selectedSkill]);
  useEffect(() => {
    if (view === 'arena') return;
    battleAudio.setBattle(view === 'battle' && battle?.status === 'active');
    battleAudio.setWorld(view === 'world');
    return () => {
      battleAudio.setBattle(false);
      battleAudio.setWorld(false);
    };
  }, [battleAudio, view, battle?.status]);
  useEffect(() => {
    if (view !== 'battle' || battle?.status !== 'won') return;
    const reward = battle.reward;
    const timer = setTimeout(
      () => {
        const drop = EQUIPMENT.find((item) => item.id === battle.drop?.itemId);
        const dropName = drop ? m(drop.name) : '';
        const dropText = drop
          ? battle.drop?.duplicateCoins
            ? text(
                ` ${dropName} repetido: +${battle.drop.duplicateCoins} moedas.`,
                ` Duplicate ${dropName}: +${battle.drop.duplicateCoins} coins.`
              )
            : text(
                ` ${dropName} foi guardado no inventário!`,
                ` ${dropName} was stored in your inventory!`
              )
          : '';
        // Winning closes the battle with its own transition; the reward shows on arrival.
        travel('world', 'victory', undefined, () => {
          setNotice(
            (reward
              ? text(
                  `Vitória! +${reward} moedas e +30 XP. Recompensa registrada.`,
                  `Victory! +${reward} coins and +30 XP. Reward recorded.`
                )
              : text(
                  'Vitória! Você voltou à clareira.',
                  'Victory! You returned to the clearing.'
                )) + dropText
          );
          setCombatPhase('idle');
        });
      },
      battle.drop ? 6000 : 2000
    );
    return () => clearTimeout(timer);
    // Only the confirmed battle result owns this timer; changing screens cancels it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, battle?.id, battle?.status]);

  const startBattle = async (selectedLang = language, selectedCreature = creature) => {
    setCombatPhase('idle');
    const next = await act({
      type: 'battle-start',
      language: selectedLang,
      creature: selectedCreature,
    });
    if (!next) return;
    // Meeting a creature in the grass flashes the screen and closes it in
    // blinds before the battle opens.
    if (view === 'world') travel('battle', 'encounter');
    else go('battle');
  };
  const acceptArenaInvite = async (roomId: string) => {
    if (pending.current) return;
    pending.current = true;
    stateRevision.current++;
    setBusy(true);
    try {
      const next = await arenaTransport({ type: 'accept', roomId, language });
      setArenaSeed(next);
      setArenaInvitations([]);
      travel('arena', 'return');
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : text('Não foi possível aceitar o convite.', 'Could not accept the invitation.')
      );
    } finally {
      pending.current = false;
      setBusy(false);
    }
  };

  const openPotionMenu = () => {
    setSelectedSkill(POTION_ACTION);
    setPotionMenu(true);
    battleAudio.play('select');
  };
  const closePotionMenu = () => {
    setPotionMenu(false);
    // Back on the battle actions, the cursor returns to "Usar poções".
    requestAnimationFrame(() =>
      skillButtons.current[POTION_ACTION]?.focus({ preventScroll: true })
    );
  };
  const handleBattleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (
      view !== 'battle' ||
      battle?.status !== 'active' ||
      battle.question ||
      potionMenu ||
      busy ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    )
      return;
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest('input, textarea, select, [contenteditable="true"], [role="textbox"]'))
      return;
    const button = target?.closest('button');
    if (button && !button.classList.contains('ad-skill-card-btn')) return;
    const key = event.key.toLowerCase();
    const previous = ['arrowleft', 'arrowup', 'a', 'w'].includes(key);
    const next = ['arrowright', 'arrowdown', 'd', 's'].includes(key);
    if (previous || next || key === 'home' || key === 'end') {
      event.preventDefault();
      event.stopPropagation();
      const index =
        key === 'home'
          ? 0
          : key === 'end'
            ? BATTLE_ACTIONS - 1
            : (selectedSkill + (previous ? -1 : 1) + BATTLE_ACTIONS) % BATTLE_ACTIONS;
      setSelectedSkill(index);
      skillButtons.current[index]?.focus({ preventScroll: true });
      battleAudio.play('select');
    } else if (key === 'enter' || key === ' ') {
      event.preventDefault();
      event.stopPropagation();
      if (event.repeat) return;
      if (selectedSkill === POTION_ACTION) {
        openPotionMenu();
        return;
      }
      void act({
        type: 'battle-skill',
        battle: battle.id,
        turn: battle.turn,
        skill: SKILLS[selectedSkill].id,
      });
    }
  };

  return (
    <div
      ref={adventureRoot}
      className={`adventure adventure-${view}`}
      onPointerDownCapture={() => battleAudio.unlock()}
      onKeyDownCapture={() => battleAudio.unlock()}
      onKeyDown={handleBattleKeyDown}
    >
      {/* HEADER BAR */}
      <header className="ad-page-heading">
        {view !== 'home' ? (
          <button
            className="ad-back-button"
            aria-label={
              view === 'battle' || view === 'arena' || view === 'boss'
                ? text('Voltar ao Mundinho', 'Back to the World')
                : text('Voltar para a tela inicial', 'Back to the home screen')
            }
            disabled={busy}
            onClick={() => {
              if (view === 'battle' && battle?.status === 'active')
                void act({ type: 'battle-flee', battle: battle.id });
              else if (view === 'battle' && battle?.status === 'won') travel('world', 'victory');
              else if (view === 'battle' && battle?.status === 'lost') travel('world', 'defeat');
              else if (view === 'arena') travel('world', 'return', () => setArenaSeed(null));
              else if (view === 'boss') travel('world', 'return');
              else go(view === 'battle' ? 'world' : 'home');
            }}
          >
            <ArrowLeft size={22} />
          </button>
        ) : null}

        <div className="ad-heading-text">
          <h1 tabIndex={-1} ref={heading}>
            {text(TITLES[view], TITLES_EN[view])}
          </h1>
          {view === 'home' && (
            <p className="ad-subtitle">
              {text(
                'Escolha uma linguagem e siga uma lição de cada vez.',
                'Pick a language and take one lesson at a time.'
              )}
            </p>
          )}
        </div>

        {(view === 'world' || view === 'battle' || view === 'boss' || view === 'arena') && (
          <button
            className="ad-battle-sound"
            aria-label={
              soundEnabled
                ? text('Silenciar sons do jogo', 'Mute game sounds')
                : text('Ativar sons do jogo', 'Turn on game sounds')
            }
            aria-pressed={soundEnabled}
            onClick={toggleBattleSound}
          >
            {soundEnabled ? <Volume2 size={19} /> : <VolumeX size={19} />}
          </button>
        )}
        {view === 'avatar' && (
          <button
            className="ad-save-pill"
            disabled={busy || !data}
            onClick={() =>
              void act(
                { type: 'avatar', avatar: draft },
                text(
                  'Avatar salvo! Visual atualizado no mundo e nas batalhas.',
                  'Avatar saved! Look updated in the world and in battles.'
                )
              )
            }
          >
            {busy ? text('Salvando…', 'Saving…') : text('Salvar', 'Save')}
          </button>
        )}
      </header>

      {view !== 'arena' &&
        arenaInvitations.map((invite) => (
          <div className="ad-arena-invitation" role="status" key={invite.roomId}>
            <Swords size={20} />
            <p>
              <strong>{invite.hostName}</strong>{' '}
              {text('convidou você para a arena do Mundinho.', 'invited you to the World arena.')}
            </p>
            <button
              type="button"
              disabled={busy || (view === 'battle' && battle?.status === 'active')}
              onClick={() => void acceptArenaInvite(invite.roomId)}
            >
              {text('Aceitar e entrar', 'Accept and join')}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                void arenaTransport({ type: 'decline', roomId: invite.roomId })
                  .then(() =>
                    setArenaInvitations((items) => items.filter((i) => i.roomId !== invite.roomId))
                  )
                  .catch((e) => setError(e.message));
              }}
            >
              {text('Recusar', 'Decline')}
            </button>
          </div>
        ))}

      {/* ERROR & SUCCESS NOTICES */}
      {error && (
        <div className="ad-error" role="alert">
          <span>{error}</span>
          <button onClick={() => void load()}>{text('Tentar novamente', 'Try again')}</button>
        </div>
      )}
      {notice && (
        <div className="ad-notice" role="status">
          <Check size={18} />
          <span>{notice}</span>
        </div>
      )}

      {/* ============================================================ */}
      {/* 1. VIEW: HOME (Matching Image 1)                            */}
      {/* ============================================================ */}
      {view === 'home' && (
        <AdventureHome
          language={language}
          courses={courses}
          avatar={equippedAvatar}
          effect={Boolean(data?.equipped.effect)}
          frame={Boolean(data?.equipped.frame)}
          coins={data?.coins ?? 0}
          level={data ? xp : { level: 1, current: 0, needed: 100 }}
          checkin={data?.checkin ?? null}
          missions={(data?.missions ?? EMPTY_MISSIONS).map((mission) => ({
            ...mission,
            name: translateMundinho(mission.name, uiLanguage),
          }))}
          busy={busy}
          assetBase={assetBase}
          onLanguage={(selected) => {
            setLanguage(selected);
            onLanguageChange?.(selected);
          }}
          onCourse={onCourse}
          onOpen={go}
          onCheckin={() =>
            void act(
              { type: 'checkin' },
              text(
                `Check-in realizado com sucesso! +${data?.checkin.reward} moedas adicionadas.`,
                `Checked in! +${data?.checkin.reward} coins added.`
              )
            )
          }
          onMission={(mission) =>
            void act(
              { type: 'mission', mission },
              text('Missão resgatada com sucesso!', 'Mission claimed!')
            )
          }
          onEnade={onEnade}
        />
      )}

      {view === 'wallet' && <Wallet data={data} onOpen={go} />}
      {view === 'recharge' && <TopUp onPick={setNotice} />}

      {/* ============================================================ */}
      {/* 4. VIEW: WARDROBE                                            */}
      {/* ============================================================ */}
      {view === 'avatar' && (
        <Wardrobe
          draft={draft}
          category={category}
          inventory={data?.inventory ?? []}
          name={data?.username ?? text('Seu personagem', 'Your character')}
          assetBase={assetBase}
          saved={Boolean(notice)}
          onDraft={setDraft}
          onCategory={setCategory}
          onLocked={() => go('store')}
        />
      )}

      {/* ============================================================ */}
      {/* 5. VIEW: WORLD (2D Pixel Art RPG, Matching Image 3)          */}
      {/* ============================================================ */}
      {view === 'world' && (
        <Suspense
          fallback={
            <p className="ad-loading">
              {text('Carregando o mundinho em pixel art…', 'Loading the pixel-art world…')}
            </p>
          }
        >
          <World
            avatar={equippedAvatar}
            effect={Boolean(data?.equipped.effect)}
            frame={Boolean(data?.equipped.frame)}
            playerLevel={xp.level}
            initialPosition={worldPosition.current}
            onPositionChange={(position) => {
              worldPosition.current = position;
            }}
            assetBase={assetBase}
            username={data?.username ?? 'Pedrolado'}
            chestClaimed={data?.chest?.claimed ?? false}
            chestDay={data?.chest?.day ?? data?.checkin.day ?? ''}
            overlayOpen={transition !== null}
            onBoss={() => travel('boss', 'boss')}
            onPortal={() => travel('arena', 'descend', () => setArenaSeed(null))}
            onInventory={() => go('inventory')}
            onEncounter={(id) => {
              setCreature(id);
              void startBattle(language, id);
            }}
            onChest={async () => {
              const next = await act({ type: 'chest' });
              if (!next?.chest || next.chest.awarded === undefined)
                throw new Error(
                  text(
                    'Não foi possível confirmar o resgate. Tente novamente.',
                    'Could not confirm the claim. Try again.'
                  )
                );
              return { awarded: next.chest.awarded, reward: next.chest.reward };
            }}
          />
        </Suspense>
      )}

      {view === 'boss' && (
        <VeilBoss
          audio={battleAudio}
          onLeave={() => travel('world', 'return')}
          assetBase={assetBase}
          username={data?.username}
          level={xp.level}
        />
      )}
      {view === 'arena' && (
        <MultiplayerArena
          audio={battleAudio}
          transport={arenaTransport}
          language={language}
          initialState={arenaSeed}
          assetBase={assetBase}
          onLeave={(via) =>
            travel('world', via === 'portal' ? 'descend' : 'return', () => setArenaSeed(null))
          }
        />
      )}
      {transition && <RetroTransition key={transition.id} state={transition} />}

      {/* ============================================================ */}
      {/* 6. VIEW: BATTLE (Concept Educational Battles, Section 10)    */}
      {/* ============================================================ */}
      {view === 'battle' && (
        <div className="ad-battle-view">
          {(!battle || battle.status === 'fled') && (
            <div className="ad-battle-lobby">
              <div className="ad-lobby-header">
                <h2>{text('Prepare sua aventura', 'Prepare your adventure')}</h2>
                <p>
                  {text(
                    'Cada golpe pode sair direto ou pedir um exercício. Sem equipamentos, as chances são 75% de golpe direto e 25% de exercício. Vença criaturas para encontrar equipamentos e fortalecer seu aventureiro.',
                    'Each move can land directly or ask for an exercise. Without equipment, the odds are 75% direct hit and 25% exercise. Defeat creatures to find equipment and strengthen your adventurer.'
                  )}
                </p>
              </div>

              <div className="ad-lobby-controls">
                <label className="ad-lobby-label">
                  {text('Linguagem do Combate', 'Battle language')}
                  <select
                    value={language}
                    onChange={(e) => {
                      const selected = e.target.value as typeof language;
                      setLanguage(selected);
                      onLanguageChange?.(selected);
                    }}
                  >
                    {LANGUAGES.map((l) => (
                      <option key={l} value={l}>
                        {LANGUAGE_NAMES[l]}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <button
                className="ad-start-battle-btn"
                disabled={!data || busy}
                onClick={() => go('world')}
              >
                <Swords size={22} />
                <span>{text('Explorar o Mundinho', 'Explore the World')}</span>
              </button>
              <small className="ad-lobby-tip">
                {text(
                  'Encontre uma criatura na clareira. Você pode enfrentar criaturas de nível igual ou inferior ao seu.',
                  'Find a creature in the clearing. You can face creatures at or below your level.'
                )}
              </small>
              <div
                className="ad-encounter-levels"
                aria-label={text('Níveis das criaturas', 'Creature levels')}
              >
                {CREATURES.map((c) => (
                  <article
                    key={c.id}
                    className={canChallengeCreature(xp.level, c.level) ? '' : 'is-locked'}
                  >
                    <PixelCreature kind={c.id} />
                    <div>
                      <strong>{m(c.name)}</strong>
                      <span>
                        {text('Nível', 'Level')} {c.level} ·{' '}
                        {canChallengeCreature(xp.level, c.level)
                          ? text('Pode enfrentar', 'Can challenge')
                          : `${text('Requer nível', 'Requires level')} ${c.level}`}
                      </span>
                      <PixelMeter
                        label={`${text('Vida de', 'HP of')} ${m(c.name)}`}
                        value={100}
                        compact
                      />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {battle && battle.status !== 'fled' && (
            <div className="ad-arena-container" key={battle.id}>
              {/* Arena Battleground */}
              <div
                className={`ad-arena-scene combat-${combatPhase}`}
                data-status={battle.status}
                style={{
                  backgroundImage: `url(${adventureAsset('blue-battle.png', assetBase)})`,
                }}
              >
                {/* Enemy Combatant */}
                <div className="ad-combatant ad-combatant-enemy">
                  <div className="ad-combatant-card">
                    <div className="battle-plate-head">
                      <span className="ad-combatant-name">{m(opponent.name)}</span>
                      <span className="battle-plate-level">
                        {text('Nv.', 'Lv.')} {battle.enemyLevel ?? opponent.level}
                      </span>
                    </div>
                    <small className="ad-combatant-meta">
                      {text('Inimigo', 'Enemy')} · {LANGUAGE_NAMES[battle.language]}
                    </small>
                    <PixelMeter
                      value={battle.enemyHp}
                      max={battle.enemyMaxHp ?? 100}
                      label={`${text('Vida de', 'HP of')} ${m(opponent.name)}`}
                    />
                    <span className="ad-hp-number">
                      {battle.enemyHp} / {battle.enemyMaxHp ?? 100} {text('PV', 'HP')}
                    </span>
                  </div>
                  <div
                    className={`battle-sprite battle-sprite-enemy${combatPhase === 'enemy-hurt' ? ' is-hit' : ''}`}
                  >
                    <PixelCreature
                      kind={opponent.id}
                      color={opponent.color}
                      pose={
                        battle.status === 'won'
                          ? 'out'
                          : combatPhase === 'enemy-attack'
                            ? 'attack'
                            : combatPhase === 'enemy-hurt'
                              ? 'hurt'
                              : 'idle'
                      }
                    />
                    {combatPhase === 'enemy-attack' && (
                      <BattleEffects
                        kind={CREATURE_ELEMENTS[opponent.id]?.element ?? 'slime'}
                        stage="cast"
                      />
                    )}
                    {combatPhase === 'enemy-hurt' && (
                      <>
                        <BattleEffects kind={attackEffect} stage="impact" />
                        <HitSpark />
                        <span className="combat-damage" aria-hidden="true">
                          −{impact}
                        </span>
                      </>
                    )}
                    {combatPhase === 'miss' && (
                      <span className="battle-miss" aria-hidden="true">
                        {text('Errou', 'Miss')}
                      </span>
                    )}
                  </div>
                </div>

                {/* Player Combatant */}
                <div className="ad-combatant ad-combatant-player">
                  <div
                    className={`battle-sprite battle-sprite-player${combatPhase === 'player-hurt' ? ' is-hit' : ''}`}
                  >
                    <PixelAvatar
                      avatar={equippedAvatar}
                      direction={combatPhase === 'flee' ? 'left' : 'right'}
                      bow={attackEffect === 'focus'}
                      walking={combatPhase === 'flee'}
                      motion={
                        combatPhase === 'player-attack'
                          ? 'attack'
                          : combatPhase === 'player-hurt'
                            ? 'hurt'
                            : combatPhase === 'victory'
                              ? 'victory'
                              : 'idle'
                      }
                    />
                    {combatPhase === 'player-attack' && (
                      <BattleEffects kind={attackEffect} stage="cast" />
                    )}
                    {(combatPhase === 'enemy-hurt' || combatPhase === 'potion') && healing > 0 && (
                      <>
                        <BattleEffects kind="focus" stage="heal" />
                        <span className="combat-damage battle-heal" aria-hidden="true">
                          +{healing}
                        </span>
                      </>
                    )}
                    {combatPhase === 'player-hurt' && (
                      <>
                        <BattleEffects
                          kind={CREATURE_ELEMENTS[opponent.id]?.element ?? 'slime'}
                          stage="impact"
                        />
                        <HitSpark />
                        <span className="combat-damage battle-damage-player" aria-hidden="true">
                          −{incomingDamage}
                        </span>
                      </>
                    )}
                  </div>
                  <div className="ad-combatant-card">
                    <div className="battle-plate-head">
                      <span className="ad-combatant-name">{data?.username}</span>
                      <span className="battle-plate-level">
                        {text('Nv.', 'Lv.')} {xp.level}
                      </span>
                    </div>
                    {(battle.effects?.strength || (battle.effects?.regen ?? 0) > 0) && (
                      <span className="battle-plate-effects">
                        {battle.effects?.strength && (
                          <span className="battle-effect is-strength">
                            {text('Força', 'Strength')}
                          </span>
                        )}
                        {(battle.effects?.regen ?? 0) > 0 && (
                          <span className="battle-effect is-regen">
                            {text('Regeneração', 'Regeneration')} ×{battle.effects?.regen}
                          </span>
                        )}
                      </span>
                    )}
                    <PixelMeter
                      value={battle.hp}
                      max={battle.maxHp ?? combatStats.maxHp}
                      label={`${text('Vida de', 'HP of')} ${data?.username ?? text('jogador', 'player')}`}
                    />
                    <span className="ad-hp-number">
                      {battle.hp} / {battle.maxHp ?? combatStats.maxHp} {text('PV', 'HP')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Console & Battle Turn Actions */}
              <div className="ad-battle-bottom-console">
                <div
                  className="battle-say"
                  data-ended={battle.status === 'active' ? undefined : ''}
                >
                  <p className="ad-battle-narrative" role="status" aria-live="polite">
                    {combatPhase === 'flee'
                      ? text(
                          'Você fugiu. Voltando para a clareira…',
                          'You fled. Heading back to the clearing…'
                        )
                      : m(battle.feedback)}
                  </p>
                  {battle.status === 'active' && (
                    <button
                      className="ad-flee-btn"
                      disabled={busy}
                      onClick={() => void act({ type: 'battle-flee', battle: battle.id })}
                    >
                      {text('Fugir', 'Flee')}
                    </button>
                  )}
                </div>

                {battle.status === 'active' ? (
                  battle.question?.code ? (
                    <CodeBattle
                      key={`${battle.id}:${battle.question.id}`}
                      question={battle.question}
                      battleLanguage={battle.language}
                      avatar={equippedAvatar}
                      busy={busy}
                      onSkip={
                        bugHunter
                          ? () =>
                              void act({
                                type: 'battle-skip',
                                battle: battle.id,
                                turn: battle.turn,
                                question: battle.question!.id,
                              })
                          : undefined
                      }
                      onEquipBugHunter={
                        !bugHunter && data?.inventory.includes(BUG_HUNTER_TITLE_ID)
                          ? () =>
                              void act(
                                { type: 'equip', item: BUG_HUNTER_TITLE_ID },
                                text(
                                  'Caça-bugs equipado. Use a habilidade para atacar.',
                                  'Bug Hunter equipped. Use the ability to attack.'
                                )
                              )
                          : undefined
                      }
                      onExecute={(code, submit) =>
                        act({
                          type: 'battle-code',
                          battle: battle.id,
                          turn: battle.turn,
                          question: battle.question!.id,
                          code,
                          submit,
                        })
                      }
                    />
                  ) : battle.question ? (
                    <QuizChallenge
                      key={`${battle.id}:${battle.question.id}`}
                      question={battle.question}
                      busy={busy}
                      onAnswer={(answer) =>
                        void act({
                          type: 'battle-answer',
                          battle: battle.id,
                          turn: battle.turn,
                          question: battle.question!.id,
                          answer,
                        })
                      }
                    />
                  ) : (
                    <>
                      {potionMenu ? (
                        <PotionMenu
                          inventory={data?.inventory ?? []}
                          healthFull={battle.hp >= (battle.maxHp ?? combatStats.maxHp)}
                          effects={{
                            strength: Boolean(battle.effects?.strength),
                            regen: battle.effects?.regen ?? 0,
                          }}
                          busy={busy}
                          onClose={closePotionMenu}
                          onUse={(item) => {
                            setPotionMenu(false);
                            void act({
                              type: 'battle-item',
                              battle: battle.id,
                              turn: battle.turn,
                              item,
                            });
                          }}
                        />
                      ) : (
                        <>
                          <div
                            className="ad-skills-grid"
                            role="toolbar"
                            aria-label={text('Ações de batalha', 'Battle actions')}
                            aria-orientation="horizontal"
                          >
                            {SKILLS.map((skill, index) => (
                              <button
                                key={skill.id}
                                disabled={busy}
                                className="ad-skill-card-btn"
                                ref={(element) => {
                                  skillButtons.current[index] = element;
                                }}
                                tabIndex={selectedSkill === index ? 0 : -1}
                                data-selected={selectedSkill === index}
                                onFocus={() => setSelectedSkill(index)}
                                onClick={() => {
                                  setSelectedSkill(index);
                                  void act({
                                    type: 'battle-skill',
                                    battle: battle.id,
                                    turn: battle.turn,
                                    skill: skill.id,
                                  });
                                }}
                              >
                                <GameIcon name={SKILL_ICONS[skill.id]} />
                                <strong>{m(skill.name)}</strong>
                                <small>{m(skill.description)}</small>
                                <em className="ad-skill-challenge">
                                  {challengeLabel(SKILL_CHALLENGE[skill.id])}
                                </em>
                              </button>
                            ))}
                            <button
                              disabled={busy}
                              className="ad-skill-card-btn ad-potion-action"
                              ref={(element) => {
                                skillButtons.current[POTION_ACTION] = element;
                              }}
                              tabIndex={selectedSkill === POTION_ACTION ? 0 : -1}
                              data-selected={selectedSkill === POTION_ACTION}
                              onFocus={() => setSelectedSkill(POTION_ACTION)}
                              onClick={openPotionMenu}
                            >
                              <GameIcon name="potion" />
                              <strong>{text('Usar poções', 'Use potions')}</strong>
                              <small>
                                {text(
                                  'Beba uma poção no lugar do golpe',
                                  'Drink one instead of attacking'
                                )}
                              </small>
                              <em className="ad-skill-challenge">
                                {potionCount
                                  ? text(`${potionCount} na bolsa`, `${potionCount} in your bag`)
                                  : text('Bolsa vazia', 'Empty bag')}
                              </em>
                            </button>
                          </div>
                          <p className="rpg-command-hint">
                            {text(
                              'WASD / setas: selecionar · Enter / Espaço: confirmar',
                              'WASD / arrows: select · Enter / Space: confirm'
                            )}
                          </p>
                        </>
                      )}
                      <p className="ad-battle-odds">
                        {bugHunter && (
                          <strong>
                            {text(
                              'Caça-bugs equipado: exercícios de código dispensados.',
                              'Bug Hunter equipped: code exercises skipped.'
                            )}
                            <br />
                          </strong>
                        )}
                        {text('Golpe direto:', 'Direct hit:')}{' '}
                        {battle.directChance ?? combatStats.directChance}% ·{' '}
                        {text('Exercício:', 'Exercise:')}{' '}
                        {100 - (battle.directChance ?? combatStats.directChance)}%
                        <span>
                          {text('Proteção:', 'Protection:')} −
                          {battle.protection ?? combatStats.protection}{' '}
                          {text('por golpe', 'per hit')} · {text('Vida máxima:', 'Max HP:')}{' '}
                          {battle.maxHp ?? combatStats.maxHp} {text('PV', 'HP')}
                        </span>
                      </p>
                    </>
                  )
                ) : (
                  <div className="ad-battle-end-card">
                    <h2>
                      {battle.status === 'won'
                        ? text(
                            'Vitória! A criatura foi derrotada!',
                            'Victory! The creature was defeated!'
                          )
                        : text('Batalha encerrada.', 'Battle over.')}
                    </h2>
                    {battle.status === 'won' && battle.reward ? (
                      <div className="battle-rewards">
                        <span>
                          <Coin />+{battle.reward} {text('moedas', 'coins')}
                        </span>
                        <span>
                          <GameIcon name="bolt" />
                          +30 XP
                        </span>
                      </div>
                    ) : (
                      <p>
                        {battle.status === 'won'
                          ? text('Você venceu a batalha!', 'You won the battle!')
                          : text(
                              'Revise o conceito e tente novamente! Suas lições continuam salvas.',
                              'Review the concept and try again! Your lessons are still saved.'
                            )}
                      </p>
                    )}
                    {battleDrop && (
                      <div className="ad-battle-drop" role="status">
                        <EquipmentSprite itemId={battleDrop.id} />
                        <div>
                          <strong>
                            {battle.drop?.duplicateCoins
                              ? text('Equipamento repetido', 'Duplicate equipment')
                              : text('Novo equipamento!', 'New equipment!')}
                          </strong>
                          <p>
                            {m(battleDrop.name)} · {m(battleDrop.rarity)}
                          </p>
                          <p>
                            {battle.drop?.duplicateCoins
                              ? text(
                                  `Convertido em ${battle.drop.duplicateCoins} moedas.`,
                                  `Converted into ${battle.drop.duplicateCoins} coins.`
                                )
                              : `${equipmentBonusLabel(battleDrop, uiLanguage)} · ${text('Guardado no inventário.', 'Stored in your inventory.')}`}
                          </p>
                        </div>
                      </div>
                    )}
                    {battle.status === 'won' && (
                      <p role="status">
                        {text(
                          'Voltando ao Mundinho em instantes…',
                          'Heading back to the World shortly…'
                        )}
                      </p>
                    )}
                    <button
                      className="ad-primary"
                      onClick={() =>
                        travel('world', battle.status === 'won' ? 'victory' : 'defeat')
                      }
                    >
                      {text('Voltar ao Mundinho', 'Back to the World')}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {(view === 'store' || view === 'inventory') && (
        <Store
          view={view}
          data={data}
          avatar={equippedAvatar}
          stats={combatStats}
          busy={busy}
          locked={battle?.status === 'active'}
          confirming={confirm}
          onConfirmChange={setConfirm}
          onOpen={go}
          onBuy={async (item, equipment) => {
            const result = await act(
              { type: 'buy', item },
              equipment
                ? text(
                    'Equipamento comprado e guardado no inventário!',
                    'Equipment bought and stored in your inventory!'
                  )
                : text(
                    'Item comprado e adicionado ao inventário!',
                    'Item bought and added to your inventory!'
                  )
            );
            if (result) setConfirm(null);
          }}
          onEquip={(item, remove, equipment) =>
            void act(
              { type: 'equip', item, remove },
              equipment
                ? remove
                  ? text('Equipamento removido.', 'Equipment removed.')
                  : text(
                      'Equipamento pronto para a próxima batalha!',
                      'Equipment ready for the next battle!'
                    )
                : remove
                  ? text('Item desequipado.', 'Item unequipped.')
                  : text('Item equipado com sucesso!', 'Item equipped!')
            )
          }
        />
      )}

      {/* FOOTER */}
      <footer className="ad-footer-badge">
        <Sparkles size={15} />
        <span>
          {text(
            'Stacklyst · Gamificação e Aprendizado de Programação',
            'Stacklyst · Gamification and Programming Learning'
          )}
        </span>
      </footer>
    </div>
  );
}
