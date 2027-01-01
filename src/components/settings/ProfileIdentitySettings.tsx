'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Lock } from 'lucide-react';
import {
  AvatarFrame,
  ProfileFlag,
  ProfileName,
  ProfileTitle,
} from '@/components/profile/ProfileIdentity';
import { Bot } from '@/components/home/Bot';
import { Pills } from '@/components/Pills';
import { FlagSelector } from '@/components/profile-inline/FlagSelector';
import { NameColorPicker } from '@/components/profile-inline/NameColorPicker';
import { invalidateCurrentUser } from '@/lib/client/current-user';
import {
  getSelectedProfileFlags,
  parseProfilePreferences,
  profilePreferencesSchema,
  type ProfileCustomizationState,
  type ProfilePreferences,
} from '@/lib/profile-customization';
import { SaveBar } from './AccountSettings';
import styles from './Settings.module.css';

const FRAME_FILTERS = [
  { id: 'all', label: 'Todas' },
  { id: 'free', label: 'Grátis' },
  { id: 'earned', label: 'Suas' },
  { id: 'pride', label: 'LGBTQIA+' },
  { id: 'country', label: 'Países' },
  { id: 'decorative', label: 'Decoradas' },
] as const;
type FrameFilter = (typeof FRAME_FILTERS)[number]['id'];

/**
 * Settings → Perfil: the identity bits shown next to a user's name everywhere
 * (display name and its style, title, avatar frame and flags). Saves through
 * the same validated endpoint as the inline profile editor.
 */
export function ProfileIdentitySettings() {
  const [state, setState] = useState<ProfileCustomizationState | null>(null);
  const [preferences, setPreferences] = useState<ProfilePreferences | null>(null);
  const [displayName, setDisplayName] = useState('');
  const [baseline, setBaseline] = useState('');
  const [frameFilter, setFrameFilter] = useState<FrameFilter>('all');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const savePending = useRef(false);

  const load = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/profile/customization', { cache: 'no-store', signal });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Não foi possível carregar seu perfil.');
      const loaded = result as ProfileCustomizationState;
      const nextPreferences = parseProfilePreferences(loaded.preferences);
      const nextName = loaded.profile?.displayName || '';
      setState(loaded);
      setPreferences(nextPreferences);
      setDisplayName(nextName);
      setBaseline(JSON.stringify({ preferences: nextPreferences, displayName: nextName }));
    } catch (failure) {
      if ((failure as Error)?.name === 'AbortError') return;
      setError(
        failure instanceof Error ? failure.message : 'Não foi possível carregar seu perfil.'
      );
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void load(controller.signal);
    return () => controller.abort();
  }, [load]);

  const dirty = Boolean(preferences) && JSON.stringify({ preferences, displayName }) !== baseline;
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const owned = useMemo(
    () => new Set(state?.achievements.filter((item) => item.unlocked).map((item) => item.id)),
    [state]
  );
  const titles = useMemo(
    () =>
      [...(state?.achievements || [])].sort(
        (a, b) => Number(b.unlocked) - Number(a.unlocked) || a.name.localeCompare(b.name)
      ),
    [state]
  );
  const frames = useMemo(
    () =>
      (state?.catalog.frames || []).filter((item) => {
        if (frameFilter === 'all') return true;
        if (frameFilter === 'free') return !item.achievementId;
        if (frameFilter === 'earned')
          return Boolean(item.achievementId && owned.has(item.achievementId));
        if (frameFilter === 'decorative')
          return !['pride', 'country', 'none'].includes(item.decoration);
        return item.decoration === frameFilter;
      }),
    [state, frameFilter, owned]
  );

  if (loading && !state) {
    return (
      <p className={styles.soft} role="status">
        Carregando seu perfil…
      </p>
    );
  }
  if (!state || !preferences) {
    return (
      <div className={`${styles.card} ${styles.centered}`}>
        <div className={styles.cardBot}>
          <Bot mood="oops" />
        </div>
        <p role="alert">{error || 'Não foi possível carregar seu perfil.'}</p>
        <button type="button" className={styles.button} onClick={() => void load()}>
          Tentar de novo
        </button>
      </div>
    );
  }

  const update = <K extends keyof ProfilePreferences>(key: K, value: ProfilePreferences[K]) => {
    setFeedback('');
    setPreferences((current) => (current ? { ...current, [key]: value } : current));
  };
  const selectedFlags = getSelectedProfileFlags(preferences);
  const frame = state.catalog.frames.find(
    (item) => item.id === preferences.frameId && item.id !== 'none'
  );
  const title = state.achievements.find(
    (item) => item.id === preferences.equippedTitleId && item.unlocked
  );

  const save = async () => {
    if (savePending.current) return;
    setError('');
    setFeedback('');
    const name = displayName.trim();
    if (!name) {
      setError('Informe um nome de exibição.');
      return;
    }
    const parsed = profilePreferencesSchema.safeParse(preferences);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || 'Confira as opções escolhidas.');
      return;
    }
    savePending.current = true;
    setSaving(true);
    try {
      const response = await fetch('/api/profile/customization', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          version: state.version,
          preferences: parsed.data,
          profile: { displayName: name },
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(
          response.status === 409
            ? 'Seu perfil mudou em outra aba. Recarregue esta seção antes de salvar.'
            : result.message || 'Não foi possível salvar.'
        );
      }
      const saved = result as ProfileCustomizationState;
      const savedPreferences = parseProfilePreferences(saved.preferences);
      const savedName = saved.profile?.displayName || name;
      setState(saved);
      setPreferences(savedPreferences);
      setDisplayName(savedName);
      setBaseline(JSON.stringify({ preferences: savedPreferences, displayName: savedName }));
      invalidateCurrentUser();
      window.dispatchEvent(new Event('stacklyst:profile-customization'));
      setFeedback('Perfil atualizado.');
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'Não foi possível salvar.');
    } finally {
      savePending.current = false;
      setSaving(false);
    }
  };

  const picture = state.avatarUrl ? (
    // eslint-disable-next-line @next/next/no-img-element -- user avatars come from several allowed hosts
    <img src={state.avatarUrl} alt="" className={styles.picture} />
  ) : (
    <span className={styles.picture}>{(displayName || '?').slice(0, 2).toUpperCase()}</span>
  );

  return (
    <div className={styles.stack}>
      <div className={styles.identity} aria-label="Prévia do perfil" role="group">
        <AvatarFrame frame={frame} className={styles.identityPicture}>
          {picture}
        </AvatarFrame>
        <div>
          <div className={styles.identityName}>
            <strong>
              <ProfileName config={{ profileStyle: { nameStyle: preferences.nameStyle } }}>
                {displayName || 'Seu nome'}
              </ProfileName>
            </strong>
            {selectedFlags.map((flag) => (
              <ProfileFlag key={flag} code={flag} />
            ))}
          </div>
          {title && <ProfileTitle title={title} />}
          <p>É assim que você aparece nos posts e no ranking.</p>
        </div>
      </div>

      <section className={styles.card}>
        <h3>Nome</h3>
        <div className={styles.field}>
          <label htmlFor="display-name">Nome de exibição</label>
          <input
            id="display-name"
            value={displayName}
            maxLength={50}
            disabled={saving}
            onChange={(event) => {
              setFeedback('');
              setDisplayName(event.target.value);
            }}
          />
        </div>
        <NameColorPicker
          value={preferences.nameStyle.color || '#0083fe'}
          disabled={saving}
          onChange={(color) => update('nameStyle', { ...preferences.nameStyle, color })}
        />
        <div className={styles.row}>
          {(
            [
              ['bold', 'Negrito'],
              ['italic', 'Itálico'],
              ['underline', 'Sublinhado'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className={styles.check} data-style={key}>
              <input
                type="checkbox"
                checked={preferences.nameStyle[key]}
                disabled={saving}
                onChange={(event) =>
                  update('nameStyle', { ...preferences.nameStyle, [key]: event.target.checked })
                }
              />
              {label}
            </label>
          ))}
          <button
            type="button"
            className={styles.textButton}
            disabled={saving}
            onClick={() =>
              update('nameStyle', { color: null, bold: false, italic: false, underline: false })
            }
          >
            Restaurar padrão
          </button>
        </div>
      </section>

      <section className={styles.card}>
        <h3>Título</h3>
        <ul className={styles.titles} tabIndex={0} aria-label="Títulos">
          <li data-on={!preferences.equippedTitleId || undefined}>
            <div>
              <strong>Sem título</strong>
            </div>
            <button
              type="button"
              aria-pressed={!preferences.equippedTitleId}
              aria-label="Sem título"
              disabled={saving}
              onClick={() => update('equippedTitleId', null)}
            >
              {preferences.equippedTitleId ? 'Usar' : 'Em uso'}
            </button>
          </li>
          {titles.map((item) => {
            const equipped = preferences.equippedTitleId === item.id;
            return (
              <li key={item.id} data-on={equipped || undefined}>
                <div>
                  <strong>{item.name}</strong>
                  <p>
                    {item.unlocked
                      ? item.description
                      : `${item.description} · ${item.progress}/${item.requirement.target}`}
                  </p>
                </div>
                <button
                  type="button"
                  aria-pressed={equipped}
                  aria-label={`${equipped ? 'Equipado' : 'Usar'}: ${item.name}`}
                  disabled={!item.unlocked || saving}
                  onClick={() => update('equippedTitleId', item.id)}
                >
                  {!item.unlocked ? (
                    <>
                      <Lock size={16} aria-hidden="true" /> Falta ganhar
                    </>
                  ) : equipped ? (
                    'Em uso'
                  ) : (
                    'Usar'
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className={styles.card}>
        <h3>Moldura</h3>
        <Pills
          label="Filtrar molduras"
          value={frameFilter}
          options={FRAME_FILTERS}
          onChange={setFrameFilter}
        />
        <div className={styles.frames}>
          {frames.map((item) => {
            const locked = Boolean(item.achievementId && !owned.has(item.achievementId));
            return (
              <button
                key={item.id}
                type="button"
                aria-label={item.name}
                aria-pressed={preferences.frameId === item.id}
                disabled={locked || saving}
                onClick={() => update('frameId', item.id)}
              >
                <AvatarFrame
                  frame={item.id === 'none' ? null : item}
                  className={styles.framePicture}
                >
                  {picture}
                </AvatarFrame>
                <span>
                  {locked && <Lock size={14} aria-hidden="true" />}
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className={styles.card}>
        <h3>Bandeiras</h3>
        <FlagSelector
          value={selectedFlags}
          disabled={saving}
          onChange={(flags) => {
            setFeedback('');
            setPreferences((current) =>
              current ? { ...current, flags, flag: flags[0] || null } : current
            );
          }}
        />
      </section>

      <SaveBar error={error} saved={feedback} active={dirty || saving}>
        {dirty && (
          <button
            type="button"
            className={styles.button}
            data-quiet=""
            disabled={saving}
            onClick={() => void load()}
          >
            Descartar
          </button>
        )}
        <button
          type="button"
          className={styles.button}
          disabled={!dirty || saving}
          onClick={() => void save()}
        >
          {saving ? 'Salvando…' : 'Salvar perfil'}
        </button>
      </SaveBar>
    </div>
  );
}
