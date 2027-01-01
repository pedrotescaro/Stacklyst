'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  BadgeCheck,
  Ban,
  Check,
  ChevronRight,
  Languages,
  LogOut,
  Search,
  Sun,
  User,
  Volume2,
  X,
} from 'lucide-react';
import { BlockedUsersSettings } from '@/components/BlockedUsersSettings';
import { Bot } from '@/components/home/Bot';
import { SpotifyLogo } from '@/components/icons/SpotifyLogo';
import { AccountSettings } from '@/components/settings/AccountSettings';
import { ProfileIdentitySettings } from '@/components/settings/ProfileIdentitySettings';
import { SpotifyConnectionSettings } from '@/components/settings/SpotifyConnectionSettings';
import styles from '@/components/settings/Settings.module.css';
import { Sidebar } from '@/components/Sidebar';
import { useLanguage } from '@/contexts/LanguageContext';
import { playSoundPreview } from '@/hooks/useSoundEffects';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { getCurrentUser, invalidateCurrentUser } from '@/lib/client/current-user';
import { saveTheme, syncTheme } from '@/lib/theme';

const SETTINGS_TABS = [
  'sua-conta',
  'perfil',
  'aparencia',
  'sons',
  'spotify',
  'idioma',
  'bloqueados',
  'acoes',
] as const;
type SettingsTab = (typeof SETTINGS_TABS)[number];
const isSettingsTab = (value: string | null): value is SettingsTab =>
  SETTINGS_TABS.includes(value as SettingsTab);

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

export default function SettingsPage() {
  const router = useRouter();
  const { language, setLanguage, t } = useLanguage();
  const { text } = useLocalizedText();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<SettingsTab>('sua-conta');
  const [showDetails, setShowDetails] = useState(false);
  const [query, setQuery] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [soundTouched, setSoundTouched] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState(false);

  // Deep links such as /settings?tab=spotify (used by the Spotify OAuth return).
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('tab');
    if (isSettingsTab(requested)) {
      setActiveTab(requested);
      setShowDetails(true);
    }
    setSoundEnabled(localStorage.getItem('stacklyst-sound') !== 'false');
  }, []);

  useEffect(() => {
    const update = () => setTheme(syncTheme());
    update();
    window.addEventListener('stacklyst:theme-changed', update);
    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener('stacklyst:theme-changed', update);
      window.removeEventListener('storage', update);
    };
  }, []);

  const load = useCallback(
    async (isActive: () => boolean = () => true) => {
      setLoading(true);
      try {
        const profile = await getCurrentUser<any>();
        if (!isActive()) return;
        if (!profile) {
          router.replace('/login');
          return;
        }
        setUser(profile);
      } catch (error) {
        console.error('Error fetching settings user:', error);
      }
      if (isActive()) setLoading(false);
    },
    [router]
  );
  useEffect(() => {
    let active = true;
    void load(() => active);
    return () => {
      active = false;
    };
  }, [load]);

  const toggleSound = () => {
    const next = !soundEnabled;
    // This preview is intentionally independent from the saved preference so
    // turning sounds off also gives immediate audible confirmation.
    playSoundPreview('notification');
    setSoundEnabled(next);
    setSoundTouched(true);
    localStorage.setItem('stacklyst-sound', String(next));
    window.dispatchEvent(new Event('stacklyst-sound-changed'));
  };

  const signOut = async () => {
    setSigningOut(true);
    setSignOutError(false);
    try {
      const response = await fetch('/api/auth/logout', { method: 'POST' });
      if (!response.ok) throw new Error(`logout ${response.status}`);
      invalidateCurrentUser();
      router.push('/');
      router.refresh();
    } catch (error) {
      console.error('Error signing out:', error);
      setSignOutError(true);
      setSigningOut(false);
    }
  };

  const tabs = [
    {
      id: 'sua-conta',
      ...t.settings.tabs.account,
      icon: User,
      keywords:
        'perfil biografia bio instituicao github discord pronome aniversario data nascimento banner capa foto salvar username',
    },
    {
      id: 'perfil',
      title: text('Perfil', 'Profile'),
      description: text('Moldura, nome, título e bandeiras', 'Frame, name, title and flags'),
      icon: BadgeCheck,
      keywords: 'perfil profile moldura frame nome name titulo title bandeira flag cor',
    },
    {
      id: 'aparencia',
      ...t.settings.tabs.appearance,
      icon: Sun,
      keywords: 'aparencia tema claro escuro light dark visual',
    },
    {
      id: 'sons',
      ...t.settings.tabs.sounds,
      icon: Volume2,
      keywords: 'sons efeito sonoro audio sound barulho volume',
    },
    {
      id: 'spotify',
      title: 'Spotify',
      description: text('Ouça músicas inteiras com sua conta', 'Play full songs with your account'),
      icon: SpotifyLogo,
      keywords: 'spotify musica music conectar conta player conexao',
    },
    {
      id: 'idioma',
      ...t.settings.tabs.language,
      icon: Languages,
      keywords: 'idioma lingua linguagem language english portugues ingles',
    },
    {
      id: 'bloqueados',
      title: text('Usuários bloqueados', 'Blocked users'),
      description: text('Quem não pode falar com você', 'Who cannot interact with you'),
      icon: Ban,
      keywords: 'bloqueados bloquear desbloquear privacidade block unblock privacy',
    },
    {
      id: 'acoes',
      ...t.settings.tabs.actions,
      icon: LogOut,
      keywords: 'acoes sair logout deslogar encerrar sessao',
    },
  ] as const;
  const wanted = normalize(query.trim());
  const visibleTabs = tabs.filter((tab) =>
    normalize(`${tab.title} ${tab.description} ${tab.keywords}`).includes(wanted)
  );

  return (
    <div data-testid="settings-shell" className="dd-platform-shell dd-platform-shell--workspace">
      <Sidebar user={user} />

      <div className={`dd-platform-body ${styles.page}`} data-details={showDetails || undefined}>
        <nav className={styles.menu} aria-label={t.settings.title}>
          <h1>{t.settings.title}</h1>
          <label className={styles.search}>
            <Search size={20} aria-hidden="true" />
            <input
              type="text"
              aria-label={t.settings.searchPlaceholder}
              placeholder={t.settings.searchPlaceholder}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            {query && (
              <button
                type="button"
                aria-label={text('Limpar busca', 'Clear search')}
                onClick={() => setQuery('')}
              >
                <X size={20} aria-hidden="true" />
              </button>
            )}
          </label>
          {visibleTabs.length === 0 ? (
            <p className={styles.soft}>{t.settings.noResults}</p>
          ) : (
            <ul>
              {visibleTabs.map((tab) => {
                const Icon = tab.icon;
                const on = activeTab === tab.id;
                return (
                  <li key={tab.id}>
                    <button
                      type="button"
                      aria-current={on ? 'page' : undefined}
                      onClick={() => {
                        setActiveTab(tab.id);
                        setShowDetails(true);
                        window.scrollTo(0, 0);
                      }}
                    >
                      <Icon
                        className={`h-6 w-6 shrink-0 ${
                          on
                            ? tab.id === 'spotify'
                              ? 'text-[#1ED760]'
                              : 'text-dd-text'
                            : 'text-dd-muted'
                        }`}
                      />
                      <span>
                        <strong>{tab.title}</strong>
                        <small>{tab.description}</small>
                      </span>
                      <ChevronRight size={20} className={styles.chevron} aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </nav>

        <main className={`dd-platform-main ${styles.panel}`}>
          <header className={styles.panelHead}>
            <button
              type="button"
              className={styles.back}
              aria-label={text('Voltar às configurações', 'Back to settings')}
              onClick={() => setShowDetails(false)}
            >
              <ArrowLeft size={22} aria-hidden="true" />
            </button>
            <h2>{tabs.find((tab) => tab.id === activeTab)?.title}</h2>
          </header>

          {user && (
            // Stays mounted, so a visit to another tab does not throw the draft away.
            <div hidden={activeTab !== 'sua-conta'}>
              <AccountSettings key={user.id} user={user} onSaved={setUser} />
            </div>
          )}
          {activeTab === 'sua-conta' &&
            !user &&
            (loading ? (
              <p className={styles.soft} role="status">
                {t.settings.loading}
              </p>
            ) : (
              // Never an empty form: saving it would erase the profile.
              <div className={`${styles.card} ${styles.centered}`} role="alert">
                <div className={styles.cardBot}>
                  <Bot mood="oops" />
                </div>
                <h3>{text('Não deu para abrir sua conta', 'Could not open your account')}</h3>
                <p>
                  {text(
                    'O servidor não respondeu. Seus dados não mudaram.',
                    'The server did not answer. Your data has not changed.'
                  )}
                </p>
                <button type="button" className={styles.button} onClick={() => void load()}>
                  {text('Tentar de novo', 'Try again')}
                </button>
              </div>
            ))}

          {activeTab === 'aparencia' && (
            <div className={styles.stack}>
              <div className={styles.themes}>
                {(
                  [
                    ['light', t.settings.appearance.lightTitle],
                    ['dark', t.settings.appearance.darkTitle],
                  ] as const
                ).map(([id, title]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={theme === id}
                    onClick={() => {
                      setTheme(id);
                      saveTheme(id);
                    }}
                  >
                    <span className={styles.themePreview} data-theme={id} aria-hidden="true">
                      <span className={styles.themeBot}>
                        <Bot mood={theme === id ? 'happy' : 'idle'} />
                      </span>
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className={styles.themeName}>
                      {title}
                      {theme === id && <Check size={22} strokeWidth={3.5} aria-hidden="true" />}
                    </span>
                  </button>
                ))}
              </div>
              <Link href="/personalize" className={`${styles.card} ${styles.linkCard}`}>
                <span>
                  <strong>{text('Personalizar perfil', 'Customize profile')}</strong>
                  <small>
                    {text('Cores, avatar e o que aparece nele', 'Colors, avatar and what it shows')}
                  </small>
                </span>
                <ChevronRight size={22} aria-hidden="true" />
              </Link>
            </div>
          )}

          {activeTab === 'sons' && (
            <div className={styles.soundStage}>
              <div>
                <p>
                  {text(
                    'Curtidas, notificações e recompensas fazem um barulhinho.',
                    'Likes, notifications and rewards make a little noise.'
                  )}
                </p>
                <button
                  type="button"
                  onClick={toggleSound}
                  aria-pressed={soundEnabled}
                  className={styles.switch}
                >
                  {soundEnabled ? t.settings.sounds.on : t.settings.sounds.off}
                  <i aria-hidden="true" />
                </button>
                {soundTouched && (
                  <p role="status" aria-live="polite" className={styles.soundNote}>
                    {soundEnabled
                      ? t.settings.sounds.enabledFeedback
                      : t.settings.sounds.disabledFeedback}
                  </p>
                )}
              </div>
              <div className={styles.soundBot}>
                <Bot mood={soundEnabled ? 'happy' : 'sleep'} />
              </div>
            </div>
          )}

          {activeTab === 'idioma' && (
            <div className={styles.stack}>
              <div
                className={styles.options}
                role="radiogroup"
                aria-label={t.settings.language.heading}
              >
                {(
                  [
                    [
                      'pt',
                      t.settings.language.portuguese,
                      t.settings.language.portugueseDescription,
                    ],
                    ['en', t.settings.language.english, t.settings.language.englishDescription],
                  ] as const
                ).map(([code, title, description]) => (
                  <button
                    key={code}
                    type="button"
                    role="radio"
                    aria-checked={language === code}
                    onClick={() => setLanguage(code)}
                  >
                    <b aria-hidden="true">{code.toUpperCase()}</b>
                    <span>
                      <strong>{title}</strong>
                      <small>{description}</small>
                    </span>
                    {language === code && <Check size={24} strokeWidth={3.5} aria-hidden="true" />}
                  </button>
                ))}
              </div>
              <p className={styles.soft}>
                {text(
                  'A escolha fica salva neste aparelho.',
                  'Your choice is saved on this device.'
                )}
              </p>
            </div>
          )}

          {activeTab === 'perfil' && <ProfileIdentitySettings />}
          {activeTab === 'spotify' && <SpotifyConnectionSettings />}
          {activeTab === 'bloqueados' && <BlockedUsersSettings />}

          {activeTab === 'acoes' && (
            <div className={`${styles.card} ${styles.centered}`}>
              <div className={styles.cardBot}>
                <Bot mood={signOutError ? 'oops' : 'idle'} />
              </div>
              <h3>{text('Já vai?', 'Leaving already?')}</h3>
              <p>
                {text(
                  'Seu progresso fica guardado. É só entrar de novo quando quiser.',
                  'Your progress is saved. Just sign in again whenever you want.'
                )}
              </p>
              {signOutError && (
                <p role="alert" className={styles.alert}>
                  {text(
                    'Não deu para sair agora. Tente de novo.',
                    'Could not sign out right now. Try again.'
                  )}
                </p>
              )}
              <button
                type="button"
                className={styles.button}
                onClick={signOut}
                disabled={signingOut}
              >
                {signingOut ? text('Saindo…', 'Signing out…') : t.settings.actions.signOut}
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
