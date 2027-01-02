'use client';
import { MentionTextarea } from '@/components/MentionTextarea';
import { parseMentions } from '@/lib/mentions';
import { ColorPalette } from '@/components/ColorPalette';

import Link from 'next/link';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type CSSProperties,
} from 'react';
import {
  ArrowDown,
  ArrowUp,
  Award,
  Camera,
  CircleUserRound,
  Check,
  GraduationCap,
  ImagePlus,
  Link2,
  Lock,
  MapPin,
  Music2,
  Palette,
  Pencil,
  Plus,
  Tags,
  Trash2,
  Type,
  X,
} from 'lucide-react';
import { ProfileActions } from './ProfileActions';
import { BannerColorPicker } from './BannerColorPicker';
import { NameColorPicker } from './NameColorPicker';
import {
  AvatarFrame,
  ProfileFlag,
  ProfileName,
  ProfileTitle,
} from '@/components/profile/ProfileIdentity';
import { AvatarPhotoEditor } from '@/components/profile-customization/AvatarPhotoEditor';
import { invalidateCurrentUser } from '@/lib/client/current-user';
import {
  parseProfilePreferences,
  profilePreferencesSchema,
  type ProfileCustomizationState,
  type ProfilePreferences,
} from '@/lib/profile-customization';
import { readProfileIdentity, readableColor } from '@/lib/profile-style';
import type { PublicProfileCustomization } from '@/components/profile/ProfilePublic';
import { ContextPopover } from './ContextPopover';
import { FlagSelector } from './FlagSelector';
import { MusicSelector } from './MusicSelector';
import { KlipyGifSearch } from '@/components/gif/KlipyGifSearch';
import { GifIcon } from '@/components/icons/GifIcon';
import { isKlipyMediaUrl, type KlipyGif } from '@/lib/klipy';
import { SpotifyTrackCard } from '@/components/music/SpotifyTrackCard';
import { DiscordIcon, GitHubIcon } from '@/components/auth/OAuthProviderIcons';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import styles from './InlineProfile.module.css';

export interface SocialProfile {
  id: string;
  username: string;
  name?: string | null;
  bio?: string | null;
  institution?: string | null;
  pronouns?: string | null;
  birthday?: string | null;
  github_username?: string | null;
  discord_username?: string | null;
  banner_url?: string | null;
  avatar_url?: string | null;
  avatar_config?: unknown;
  created_at: string;
  total_xp: number;
  customization?: PublicProfileCustomization | null;
}
export type FollowedByUser = {
  id: string;
  username: string;
  name?: string | null;
  avatar_url?: string | null;
};
type Basics = {
  displayName: string;
  bio: string | null;
  institution: string | null;
  pronouns: string | null;
  github_username: string | null;
  discord_username: string | null;
  birthday: string | null;
};
type Study = {
  subject: string;
  description: string | null;
  progress: number | null;
  status: 'studying' | 'paused' | 'completed';
};

function initialBasics(profile: SocialProfile): Basics {
  const config = profile.avatar_config as { name?: string; displayName?: string } | undefined;
  return {
    displayName: profile.name || config?.name || config?.displayName || profile.username,
    bio: profile.bio || null,
    institution: profile.institution || null,
    pronouns: profile.pronouns || null,
    github_username: profile.github_username || null,
    discord_username: profile.discord_username || null,
    birthday: profile.birthday?.slice(0, 10) || null,
  };
}
function studiesOf(preferences: ProfilePreferences): Study[] {
  return preferences.studyDetails?.length
    ? preferences.studyDetails
    : preferences.studies.map((subject) => ({
        subject,
        description: null,
        progress: null,
        status: 'studying',
      }));
}
function flagsOf(preferences: ProfilePreferences) {
  return preferences.flags?.length ? preferences.flags : preferences.flag ? [preferences.flag] : [];
}

function useUnsavedProfile(dirty: boolean) {
  const { text } = useLocalizedText();
  useEffect(() => {
    if (!dirty) return;
    const warning = text(
      'Você tem alterações não salvas. Sair e descartar essas alterações?',
      'You have unsaved changes. Leave and discard them?'
    );
    const before = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    const click = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (
        !(target instanceof HTMLAnchorElement) ||
        target.target === '_blank' ||
        target.href === location.href ||
        (target.hash && new URL(target.href).pathname === location.pathname)
      )
        return;
      if (!window.confirm(warning)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    };
    let restoring = false;
    const back = () => {
      if (restoring) {
        restoring = false;
        return;
      }
      if (!window.confirm(warning)) {
        restoring = true;
        history.forward();
      }
    };
    window.addEventListener('beforeunload', before);
    document.addEventListener('click', click, true);
    window.addEventListener('popstate', back);
    return () => {
      window.removeEventListener('beforeunload', before);
      document.removeEventListener('click', click, true);
      window.removeEventListener('popstate', back);
    };
  }, [dirty, text]);
}

async function uploadImage(file: File, errorMessage: string) {
  const form = new FormData();
  form.append('file', file);
  const response = await fetch('/api/upload', { method: 'POST', body: form });
  const result = await response.json();
  if (!response.ok || typeof result.url !== 'string')
    throw new Error(result.message || result.error || errorMessage);
  return result.url as string;
}

export function SocialProfileOverview({
  profile,
  currentUserId,
  following,
  followers,
  followingCount,
  followedBy = [],
  onFollowToggle,
  onChallenge,
  onShowFollowers,
  onShowFollowing,
  onSaved,
  onPreview,
}: {
  profile: SocialProfile;
  currentUserId: string;
  following: boolean;
  followers: number;
  followingCount: number;
  followedBy?: FollowedByUser[];
  onFollowToggle: () => Promise<void>;
  onChallenge?: (trigger: HTMLButtonElement | null) => void;
  onShowFollowers: () => void;
  onShowFollowing: () => void;
  onSaved: (profile: SocialProfile) => void;
  onPreview?: (preferences: ProfilePreferences | null) => void;
}) {
  const isOwner = profile.id === currentUserId;
  const { text, locale } = useLocalizedText();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [state, setState] = useState<ProfileCustomizationState | null>(null);
  const [preferences, setPreferences] = useState(() =>
    parseProfilePreferences(profile.customization?.preferences)
  );
  const [basics, setBasics] = useState(() => initialBasics(profile));
  const [avatarUrl, setAvatarUrl] = useState<string | null>(profile.avatar_url || null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [bannerPreview, setBannerPreview] = useState<string | null>(null);
  const [clearBanner, setClearBanner] = useState(false);
  const [baseline, setBaseline] = useState('');
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [tagSuggestions, setTagSuggestions] = useState<string[]>([]);
  const [frameFilter, setFrameFilter] = useState('all');
  const [socialMode, setSocialMode] = useState<'none' | 'github' | 'discord' | 'both'>(() => {
    if (profile.github_username && profile.discord_username) return 'both';
    if (profile.github_username) return 'github';
    if (profile.discord_username) return 'discord';
    return 'none';
  });
  const savePending = useRef(false);
  const readRequest = useRef<AbortController | null>(null);
  const urls = useRef<Set<string>>(new Set());
  const localDraft = JSON.stringify({ preferences, basics, avatarUrl });
  const dirty =
    editing && (Boolean(avatarFile || bannerFile || clearBanner) || localDraft !== baseline);
  useUnsavedProfile(dirty);

  useEffect(() => {
    if (editing) return;
    setPreferences(parseProfilePreferences(profile.customization?.preferences));
    setBasics(initialBasics(profile));
    setAvatarUrl(profile.avatar_url || null);
    setSocialMode(
      profile.github_username && profile.discord_username
        ? 'both'
        : profile.github_username
          ? 'github'
          : profile.discord_username
            ? 'discord'
            : 'none'
    );
  }, [profile, editing]);
  useEffect(() => {
    onPreview?.(editing ? preferences : null);
  }, [editing, preferences, onPreview]);
  useEffect(
    () => () => {
      readRequest.current?.abort();
      urls.current.forEach((url) => URL.revokeObjectURL(url));
    },
    []
  );
  useEffect(() => {
    if (!editing || tagInput.trim().length < 2) {
      setTagSuggestions([]);
      return;
    }
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      void fetch(`/api/profile/tags?q=${encodeURIComponent(tagInput.trim())}`, {
        signal: controller.signal,
      })
        .then((r) => (r.ok ? r.json() : { tags: [] }))
        .then((data) => setTagSuggestions(Array.isArray(data.tags) ? data.tags.slice(0, 6) : []))
        .catch(() => undefined);
    }, 300);
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [editing, tagInput]);

  const loadState = useCallback(async () => {
    readRequest.current?.abort();
    const controller = new AbortController();
    readRequest.current = controller;
    const response = await fetch('/api/profile/customization', {
      cache: 'no-store',
      signal: controller.signal,
    });
    const result = await response.json();
    if (!response.ok)
      throw new Error(
        result.message ||
          result.error ||
          text('Não foi possível carregar o editor.', 'Could not load the editor.')
      );
    return result as ProfileCustomizationState;
  }, [text]);
  const startEditing = async () => {
    if (!isOwner || loading || editing) return;
    setLoading(true);
    setError('');
    setFeedback('');
    try {
      const loaded = await loadState();
      const nextBasics = { ...initialBasics(profile), ...loaded.profile };
      const nextPreferences = parseProfilePreferences(loaded.preferences);
      setState(loaded);
      setPreferences(nextPreferences);
      setBasics(nextBasics);
      setAvatarUrl(loaded.avatarUrl);
      setAvatarFile(null);
      setBannerFile(null);
      setBannerPreview(null);
      setClearBanner(false);
      setBaseline(
        JSON.stringify({
          preferences: nextPreferences,
          basics: nextBasics,
          avatarUrl: loaded.avatarUrl,
        })
      );
      setEditing(true);
    } catch (failure) {
      setError(
        failure instanceof Error
          ? failure.message
          : text(
              'Não foi possível abrir a edição. Tente novamente.',
              'Could not open the editor. Try again.'
            )
      );
    } finally {
      setLoading(false);
    }
  };
  const cancel = () => {
    if (saving) return;
    setEditing(false);
    setAvatarFile(null);
    setBannerFile(null);
    setBannerPreview(null);
    setClearBanner(false);
    setError('');
    setFeedback(text('Alterações descartadas.', 'Changes discarded.'));
    setSocialMode(
      profile.github_username && profile.discord_username
        ? 'both'
        : profile.github_username
          ? 'github'
          : profile.discord_username
            ? 'discord'
            : 'none'
    );
  };
  const save = async () => {
    if (!isOwner || !state || savePending.current) return;
    setError('');
    setFeedback('');
    const parsed = profilePreferencesSchema.safeParse(preferences);
    if (!parsed.success) {
      setError(
        parsed.error.issues[0]?.message ||
          text('Confira as opções de personalização.', 'Check your customization options.')
      );
      return;
    }
    if (!basics.displayName.trim()) {
      setError(text('Informe um nome de exibição.', 'Enter a display name.'));
      return;
    }
    savePending.current = true;
    setSaving(true);
    try {
      let nextAvatar = avatarUrl;
      let nextPreferences = parsed.data;
      if (avatarFile) {
        nextAvatar = await uploadImage(
          avatarFile,
          text('Não foi possível enviar a imagem.', 'Could not upload the image.')
        );
        setAvatarUrl(nextAvatar);
        setAvatarFile(null);
      }
      if (bannerFile) {
        const imageUrl = await uploadImage(
          bannerFile,
          text('Não foi possível enviar a imagem.', 'Could not upload the image.')
        );
        nextPreferences = {
          ...nextPreferences,
          banner: { ...nextPreferences.banner, mode: 'image', imageUrl },
        };
        setPreferences(nextPreferences);
        setBannerFile(null);
        setBannerPreview(null);
      }
      const response = await fetch('/api/profile/customization', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          version: state.version,
          preferences: nextPreferences,
          profile: basics,
          avatarUrl: nextAvatar,
          ...(clearBanner && nextPreferences.banner.mode === 'default'
            ? { clearBanner: true }
            : {}),
        }),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(
          response.status === 409
            ? text(
                'Seu perfil foi alterado em outra sessão. Suas escolhas continuam aqui. Recarregue a página para comparar antes de salvar.',
                'Your profile changed in another session. Your choices are still here. Reload to compare before saving.'
              )
            : result.message ||
                result.error ||
                text('Não foi possível salvar as alterações.', 'Could not save your changes.')
        );
      const saved = result as ProfileCustomizationState;
      setState(saved);
      const savedBasics = { ...basics, ...saved.profile };
      const title = saved.achievements.find(
        (item) => item.id === saved.preferences.equippedTitleId && item.unlocked
      );
      const frame = saved.catalog.frames.find(
        (item) => item.id === saved.preferences.frameId && item.id !== 'none'
      );
      const currentConfig =
        profile.avatar_config && typeof profile.avatar_config === 'object'
          ? (profile.avatar_config as Record<string, unknown>)
          : {};
      const updated: SocialProfile = {
        ...profile,
        ...savedBasics,
        name: savedBasics.displayName,
        avatar_url: saved.avatarUrl,
        banner_url:
          saved.bannerUrl !== undefined
            ? saved.bannerUrl
            : saved.preferences.banner.mode === 'image'
              ? saved.preferences.banner.imageUrl
              : clearBanner
                ? null
                : profile.banner_url,
        avatar_config: {
          ...currentConfig,
          name: savedBasics.displayName,
          displayName: savedBasics.displayName,
          profileStyle: {
            nameStyle: saved.preferences.nameStyle,
            flag: saved.preferences.flag,
            flags: saved.preferences.flags,
            frame: frame || null,
            title: title || null,
          },
        },
        customization: {
          preferences: saved.preferences,
          achievements: saved.achievements.filter(
            (item) => saved.preferences.featuredAchievementIds.includes(item.id) && item.unlocked
          ),
        },
      };
      setPreferences(saved.preferences);
      setBasics(savedBasics);
      setSocialMode(
        savedBasics.github_username && savedBasics.discord_username
          ? 'both'
          : savedBasics.github_username
            ? 'github'
            : savedBasics.discord_username
              ? 'discord'
              : 'none'
      );
      setAvatarUrl(saved.avatarUrl);
      setAvatarFile(null);
      setBannerFile(null);
      setClearBanner(false);
      setEditing(false);
      onSaved(updated);
      invalidateCurrentUser();
      window.dispatchEvent(new Event('stacklyst:profile-customization'));
      setFeedback(text('Perfil atualizado.', 'Profile updated.'));
    } catch (failure) {
      setError(
        failure instanceof Error
          ? failure.message
          : text(
              'Sem conexão. Suas alterações continuam aqui; tente salvar novamente.',
              'No connection. Your changes are still here. Try saving again.'
            )
      );
    } finally {
      savePending.current = false;
      setSaving(false);
    }
  };
  const updatePreference = <K extends keyof ProfilePreferences>(
    key: K,
    value: ProfilePreferences[K]
  ) => setPreferences((current) => ({ ...current, [key]: value }));
  const updateStudy = (index: number, change: Partial<Study>) => {
    const details = studiesOf(preferences).map((item, i) =>
      i === index ? { ...item, ...change } : item
    );
    setPreferences((current) => ({
      ...current,
      studyDetails: details,
      studies: details.map((item) => item.subject),
    }));
  };
  const updateTags = (tags: string[], colors = preferences.tagColors || {}) =>
    setPreferences((current) => ({
      ...current,
      tags,
      tagColors: Object.fromEntries(Object.entries(colors).filter(([key]) => tags.includes(key))),
    }));
  const addTag = (input = tagInput) => {
    const tag = input.trim().replace(/^#/, '').toLowerCase();
    if (!/^[\p{L}\p{N}_+-]{2,24}$/u.test(tag)) {
      setError(
        text(
          'Use de 2 a 24 letras, números, +, - ou _ na tag.',
          'Use 2 to 24 letters, numbers, +, - or _ in the tag.'
        )
      );
      return;
    }
    if (preferences.tags.length >= 10) {
      setError(text('Você pode escolher até dez tags.', 'You can choose up to ten tags.'));
      return;
    }
    if (!preferences.tags.includes(tag)) updateTags([...preferences.tags, tag]);
    setTagInput('');
    setError('');
  };
  const chooseBanner = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (
      !['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type) ||
      file.size > 5 * 1024 * 1024
    ) {
      setError(
        text(
          'Escolha uma imagem JPEG, PNG, WebP ou GIF de até 5 MB.',
          'Choose a JPEG, PNG, WebP or GIF image up to 5 MB.'
        )
      );
      return;
    }
    const url = URL.createObjectURL(file);
    urls.current.add(url);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      if (
        image.naturalWidth < 32 ||
        image.naturalHeight < 32 ||
        image.naturalWidth * image.naturalHeight > 40_000_000
      )
        throw new Error(
          text(
            'Use uma imagem de pelo menos 32 × 32 pixels e até 40 megapixels.',
            'Use an image at least 32 × 32 pixels and up to 40 megapixels.'
          )
        );
      setBannerFile(file);
      setBannerPreview(url);
      setClearBanner(false);
      setPreferences((current) => ({
        ...current,
        banner: { ...current.banner, mode: 'image', positionX: 50, positionY: 50 },
      }));
      setError('');
    } catch (failure) {
      setError(
        failure instanceof Error
          ? failure.message
          : text('Não foi possível abrir a imagem.', 'Could not open the image.')
      );
    }
  };

  const chooseGifBanner = (gif: KlipyGif) => {
    setBannerFile(null);
    setBannerPreview(null);
    setClearBanner(false);
    setPreferences((current) => ({
      ...current,
      banner: { ...current.banner, mode: 'image', imageUrl: gif.url, positionX: 50, positionY: 50 },
    }));
    setError('');
  };

  const chooseGifAvatar = (gif: KlipyGif) => {
    setAvatarFile(null);
    setAvatarUrl(gif.url);
    setError('');
  };

  const removeAvatar = () => {
    setAvatarFile(null);
    setAvatarUrl(null);
  };

  const activePreferences = editing
    ? preferences
    : parseProfilePreferences(profile.customization?.preferences);
  const activeBasics = editing ? basics : initialBasics(profile);
  const activeAvatar = editing ? avatarUrl : profile.avatar_url;
  const background = activePreferences.appearance.backgroundColor;
  const identity = readProfileIdentity(profile.avatar_config);
  const frame = editing
    ? state?.catalog.frames.find(
        (item) => item.id === activePreferences.frameId && item.id !== 'none'
      )
    : identity.frame;
  const title = editing
    ? state?.achievements.find(
        (item) => item.id === activePreferences.equippedTitleId && item.unlocked
      )
    : identity.title;
  const banner = activePreferences.banner;
  const bannerImage =
    editing && bannerPreview
      ? bannerPreview
      : banner.mode === 'image'
        ? banner.imageUrl
        : banner.mode === 'default'
          ? editing && clearBanner
            ? null
            : editing && state?.bannerUrl !== undefined
              ? state.bannerUrl
              : profile.banner_url
          : null;
  const bannerKind =
    banner.mode === 'image' && !bannerPreview && isKlipyMediaUrl(banner.imageUrl)
      ? 'gif'
      : banner.mode;
  const colorMode = banner.mode === 'gradient' ? 'gradient' : 'color';
  const coverButton = (active: boolean) =>
    `${styles.photoEditButton} ${active ? styles.coverActive : ''}`;
  const resetCover = () => {
    setBannerFile(null);
    setBannerPreview(null);
    setClearBanner(true);
    updatePreference('banner', { ...banner, mode: 'default', imageUrl: null });
  };
  const applyColorCover = (change: Partial<ProfilePreferences['banner']>) => {
    setBannerFile(null);
    setBannerPreview(null);
    setClearBanner(false);
    updatePreference('banner', { ...banner, mode: colorMode, ...change });
  };
  const coverHelp = text(
    'Clique em Salvar alterações no perfil para publicar.',
    'Select Save changes on your profile to publish.'
  );
  const coverPosition = (
    <>
      <label className={styles.field}>
        {text('Posição horizontal', 'Horizontal position')}
        <input
          className={styles.range}
          type="range"
          min="0"
          max="100"
          value={banner.positionX}
          onChange={(event) =>
            updatePreference('banner', { ...banner, positionX: Number(event.target.value) })
          }
        />
      </label>
      <label className={styles.field}>
        {text('Posição vertical', 'Vertical position')}
        <input
          className={styles.range}
          type="range"
          min="0"
          max="100"
          value={banner.positionY}
          onChange={(event) =>
            updatePreference('banner', { ...banner, positionY: Number(event.target.value) })
          }
        />
      </label>
    </>
  );
  const coverStyle: CSSProperties = {
    background:
      banner.mode === 'color'
        ? banner.color
        : banner.mode === 'gradient'
          ? `linear-gradient(120deg,${banner.color},${banner.secondaryColor})`
          : undefined,
  };
  const selectedFlags = flagsOf(activePreferences);
  const activeStudies = studiesOf(activePreferences);
  const busy = saving || loading;
  const collections = state?.achievements || [];
  const ownedIds = new Set(collections.filter((item) => item.unlocked).map((item) => item.id));

  return (
    <section
      className={styles.overview}
      aria-label={text('Perfil social', 'Social profile')}
      data-editing={editing}
    >
      <div className={styles.cover} style={coverStyle}>
        {bannerImage && (
          <img
            src={bannerImage}
            alt={text('Capa do perfil', 'Profile cover')}
            style={{ objectPosition: `${banner.positionX}% ${banner.positionY}%` }}
          />
        )}
        {editing && (
          <div
            className={styles.coverEdit}
            role="group"
            aria-label={text('Editar capa', 'Edit cover')}
          >
            <ContextPopover
              label={text('Foto da capa', 'Cover photo')}
              triggerIcon={<ImagePlus size={19} aria-hidden="true" />}
              className={coverButton(
                bannerKind === 'image' || (banner.mode === 'default' && Boolean(bannerImage))
              )}
              disabled={busy}
            >
              <div className={styles.popoverBody}>
                <label className={styles.field}>
                  {text('Enviar imagem', 'Upload image')}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    onChange={chooseBanner}
                    disabled={busy}
                  />
                </label>
                {bannerKind !== 'image' && banner.imageUrl && !isKlipyMediaUrl(banner.imageUrl) && (
                  <button
                    className={styles.button}
                    type="button"
                    onClick={() => {
                      setClearBanner(false);
                      updatePreference('banner', { ...banner, mode: 'image' });
                    }}
                  >
                    {text('Usar a imagem enviada', 'Use uploaded image')}
                  </button>
                )}
                {bannerKind === 'image' && coverPosition}
                {(bannerKind === 'image' || (banner.mode === 'default' && bannerImage)) && (
                  <button className={styles.button} type="button" onClick={resetCover}>
                    {text('Remover imagem', 'Remove image')}
                  </button>
                )}
                <p className={styles.help}>
                  {text(
                    'JPEG, PNG, WebP ou GIF de até 5 MB.',
                    'JPEG, PNG, WebP or GIF up to 5 MB.'
                  )}{' '}
                  {coverHelp}
                </p>
              </div>
            </ContextPopover>
            <ContextPopover
              label={text('Cor da capa', 'Cover color')}
              triggerIcon={<Palette size={19} aria-hidden="true" />}
              className={coverButton(banner.mode === 'color' || banner.mode === 'gradient')}
              disabled={busy}
            >
              <div className={styles.popoverBody}>
                <div
                  className={styles.bannerColorStops}
                  role="group"
                  aria-label={text('Estilo da cor', 'Color style')}
                >
                  <button
                    type="button"
                    aria-pressed={banner.mode === 'color'}
                    disabled={busy}
                    onClick={() => applyColorCover({ mode: 'color' })}
                  >
                    {text('Cor sólida', 'Solid color')}
                  </button>
                  <button
                    type="button"
                    aria-pressed={banner.mode === 'gradient'}
                    disabled={busy}
                    onClick={() => applyColorCover({ mode: 'gradient' })}
                  >
                    {text('Degradê', 'Gradient')}
                  </button>
                </div>
                <BannerColorPicker
                  banner={{ ...banner, mode: colorMode }}
                  disabled={busy}
                  onChange={(field, value) => applyColorCover({ [field]: value })}
                />
                {(banner.mode === 'color' || banner.mode === 'gradient') && (
                  <button className={styles.button} type="button" onClick={resetCover}>
                    {text('Remover cor', 'Remove color')}
                  </button>
                )}
                <p className={styles.help}>{coverHelp}</p>
              </div>
            </ContextPopover>
            <ContextPopover
              label={text('GIF da capa', 'Cover GIF')}
              triggerIcon={<GifIcon width={20} height={20} />}
              className={coverButton(bannerKind === 'gif')}
              disabled={busy}
            >
              <div className={styles.popoverBody}>
                <KlipyGifSearch
                  compact
                  searchOnSubmit
                  disabled={busy}
                  selectedUrl={banner.imageUrl}
                  onSelect={chooseGifBanner}
                  uploadHint={text(
                    'Use Foto da capa para enviar um GIF do seu dispositivo.',
                    'Use Cover photo to upload a GIF from your device.'
                  )}
                />
                {bannerKind === 'gif' && coverPosition}
                {bannerKind === 'gif' && (
                  <button className={styles.button} type="button" onClick={resetCover}>
                    {text('Remover GIF', 'Remove GIF')}
                  </button>
                )}
                <p className={styles.help}>{coverHelp}</p>
              </div>
            </ContextPopover>
          </div>
        )}
      </div>
      <div className={styles.body}>
        <div className={`${styles.avatarRow} ${!isOwner ? styles.visitorAvatarRow : ''}`}>
          <AvatarFrame frame={frame} className={styles.avatar}>
            {activeAvatar ? (
              <img
                src={activeAvatar}
                alt={text(`Foto de ${profile.username}`, `Photo of ${profile.username}`)}
              />
            ) : (
              <span>{activeBasics.displayName.slice(0, 2).toUpperCase()}</span>
            )}
          </AvatarFrame>
          {editing && (
            <div
              className={styles.avatarAction}
              role="group"
              aria-label={text('Editar foto do perfil', 'Edit profile photo')}
            >
              <ContextPopover
                label={text('Editar foto', 'Edit photo')}
                triggerIcon={<Camera size={15} />}
                className={styles.photoEditButton}
                disabled={busy}
              >
                <div className={styles.popoverBody}>
                  <AvatarPhotoEditor
                    avatarUrl={avatarUrl}
                    username={profile.username}
                    disabled={busy}
                    onPhotoSelected={(file, url) => {
                      urls.current.add(url);
                      setAvatarFile(file);
                      setAvatarUrl(url);
                    }}
                    onGifSelected={chooseGifAvatar}
                    onRemove={removeAvatar}
                    onError={setError}
                  />
                </div>
              </ContextPopover>
              <ContextPopover
                label={text('GIF da foto', 'Profile GIF')}
                triggerIcon={<GifIcon width={16} height={16} />}
                className={`${styles.photoEditButton} ${isKlipyMediaUrl(avatarUrl) ? styles.coverActive : ''}`}
                disabled={busy}
              >
                <div className={styles.popoverBody}>
                  <KlipyGifSearch
                    compact
                    searchOnSubmit
                    disabled={busy}
                    selectedUrl={isKlipyMediaUrl(avatarUrl) ? avatarUrl : null}
                    onSelect={chooseGifAvatar}
                    uploadHint={text(
                      'Use Editar foto para enviar um GIF do seu dispositivo.',
                      'Use Edit photo to upload a GIF from your device.'
                    )}
                  />
                  {isKlipyMediaUrl(avatarUrl) && (
                    <button className={styles.button} type="button" onClick={removeAvatar}>
                      {text('Remover GIF', 'Remove GIF')}
                    </button>
                  )}
                  <p className={styles.help}>{coverHelp}</p>
                </div>
              </ContextPopover>
            </div>
          )}
          <div className={`${styles.actions} ${!isOwner ? styles.visitorActions : ''}`}>
            {isOwner ? (
              editing ? (
                <>
                  <button
                    type="button"
                    className={styles.button}
                    onClick={cancel}
                    disabled={saving}
                  >
                    {text('Cancelar', 'Cancel')}
                  </button>
                  <button
                    type="button"
                    className={styles.primary}
                    onClick={() => void save()}
                    disabled={busy || !dirty}
                  >
                    <Check size={14} aria-hidden="true" />
                    {saving
                      ? text('Salvando…', 'Saving…')
                      : text('Salvar alterações', 'Save changes')}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className={styles.button}
                  onClick={() => void startEditing()}
                  disabled={loading}
                >
                  {loading
                    ? text('Abrindo edição…', 'Opening editor…')
                    : text('Editar perfil', 'Edit profile')}
                </button>
              )
            ) : (
              <ProfileActions
                userId={profile.id}
                username={profile.username}
                following={following}
                onFollowToggle={onFollowToggle}
                onChallenge={onChallenge}
              />
            )}
          </div>
        </div>
        {error && (
          <p className={styles.message} role="alert">
            {error}
          </p>
        )}
        {feedback && (
          <p className={styles.message} role="status">
            {feedback}
          </p>
        )}
        <div className={styles.identity}>
          <div className={styles.nameEditor}>
            <h1 className={styles.name}>
              <ProfileName
                config={
                  editing
                    ? { profileStyle: { nameStyle: preferences.nameStyle } }
                    : profile.avatar_config
                }
                background={background}
              >
                {editing ? (
                  <input
                    className={styles.nameInput}
                    aria-label={text('Nome de exibição', 'Display name')}
                    value={basics.displayName}
                    maxLength={50}
                    onChange={(event) =>
                      setBasics((current) => ({ ...current, displayName: event.target.value }))
                    }
                    disabled={saving}
                  />
                ) : (
                  activeBasics.displayName
                )}
              </ProfileName>
            </h1>
            <div className={styles.nameTools}>
              {editing && (
                <ContextPopover
                  label={text('Escolher título', 'Choose a title')}
                  triggerIcon={<Award size={17} aria-hidden="true" />}
                  className={styles.identityControl}
                  disabled={busy}
                >
                  <div className={styles.popoverBody}>
                    <h3 className={styles.popoverHeading}>{text('Seus títulos', 'Your titles')}</h3>
                    <p className={styles.help}>
                      {text(
                        'Equipe um título conquistado. Os demais mostram a condição de desbloqueio.',
                        'Choose a title you earned. Other titles show their unlock conditions.'
                      )}
                    </p>
                    <button
                      type="button"
                      className={styles.button}
                      onClick={() => updatePreference('equippedTitleId', null)}
                    >
                      {text('Sem título', 'No title')}
                    </button>
                    <div className={styles.collection}>
                      {collections.map((item) => (
                        <div className={styles.titleRow} key={item.id}>
                          <Award size={18} style={{ color: item.color }} aria-hidden="true" />
                          <div>
                            <strong>{item.name}</strong>
                            <small>{item.description}</small>
                            {!item.unlocked && (
                              <small>
                                {item.progress} / {item.requirement.target}
                              </small>
                            )}
                          </div>
                          <button
                            type="button"
                            className={styles.button}
                            disabled={!item.unlocked || busy}
                            aria-pressed={preferences.equippedTitleId === item.id}
                            onClick={() => updatePreference('equippedTitleId', item.id)}
                          >
                            {item.unlocked ? (
                              preferences.equippedTitleId === item.id ? (
                                text('Equipado', 'Equipped')
                              ) : (
                                text('Usar', 'Use')
                              )
                            ) : (
                              <>
                                <Lock size={12} />
                                {text('Bloqueado', 'Locked')}
                              </>
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </ContextPopover>
              )}
              {editing && (
                <ContextPopover
                  label={text('Escolher moldura', 'Choose a frame')}
                  triggerIcon={<CircleUserRound size={17} aria-hidden="true" />}
                  className={styles.identityControl}
                  disabled={busy}
                >
                  <div className={styles.popoverBody}>
                    <h3 className={styles.popoverHeading}>{text('Molduras', 'Frames')}</h3>
                    <label className={styles.field}>
                      {text('Mostrar molduras', 'Show frames')}
                      <select
                        className={styles.select}
                        value={frameFilter}
                        onChange={(event) => setFrameFilter(event.target.value)}
                      >
                        <option value="all">{text('Todas', 'All')}</option>
                        <option value="free">{text('Gratuitas', 'Free')}</option>
                        <option value="pride">LGBTQIA+</option>
                        <option value="country">{text('Países', 'Countries')}</option>
                        <option value="decorative">{text('Decorativas', 'Decorative')}</option>
                        <option value="earned">{text('Desbloqueadas', 'Unlocked')}</option>
                        <option value="locked">{text('Indisponíveis', 'Unavailable')}</option>
                        <option value="seasonal">{text('Sazonais', 'Seasonal')}</option>
                      </select>
                    </label>
                    <div className={styles.frameGrid}>
                      {state?.catalog.frames
                        .filter(
                          (item) =>
                            frameFilter === 'all' ||
                            (frameFilter === 'pride' && item.decoration === 'pride') ||
                            (frameFilter === 'country' && item.decoration === 'country') ||
                            (frameFilter === 'decorative' &&
                              !['pride', 'country', 'none'].includes(item.decoration)) ||
                            (frameFilter === 'free' && !item.achievementId) ||
                            (frameFilter === 'earned' &&
                              Boolean(item.achievementId && ownedIds.has(item.achievementId))) ||
                            (frameFilter === 'locked' &&
                              Boolean(item.achievementId && !ownedIds.has(item.achievementId))) ||
                            (frameFilter === 'seasonal' &&
                              ['halloween', 'christmas', 'hat'].includes(item.decoration))
                        )
                        .map((item) => {
                          const locked = Boolean(
                            item.achievementId && !ownedIds.has(item.achievementId)
                          );
                          return (
                            <button
                              type="button"
                              key={item.id}
                              className={styles.frameChoice}
                              aria-label={item.name}
                              aria-pressed={preferences.frameId === item.id}
                              disabled={locked || busy}
                              onClick={() => updatePreference('frameId', item.id)}
                            >
                              <AvatarFrame
                                className={styles.frameAvatar}
                                frame={item.id === 'none' ? null : item}
                              >
                                {avatarUrl && <img src={avatarUrl} alt="" />}
                              </AvatarFrame>
                              <span>
                                {locked && <Lock size={10} aria-hidden="true" />} {item.name}
                              </span>
                            </button>
                          );
                        })}
                    </div>
                  </div>
                </ContextPopover>
              )}
              {editing && (
                <ContextPopover
                  label={text('Cor e estilo do nome', 'Name color and style')}
                  triggerIcon={<Type size={17} aria-hidden="true" />}
                  className={styles.identityControl}
                  disabled={busy}
                >
                  <div className={styles.popoverBody}>
                    <h3 className={styles.popoverHeading}>
                      {text('Estilo do nome', 'Name style')}
                    </h3>
                    <NameColorPicker
                      value={preferences.nameStyle.color || '#0083fe'}
                      disabled={busy}
                      onChange={(color) =>
                        updatePreference('nameStyle', {
                          ...preferences.nameStyle,
                          color,
                        })
                      }
                    />
                    <div className={styles.rowWrap}>
                      {(
                        [
                          ['bold', text('Negrito', 'Bold')],
                          ['italic', text('Itálico', 'Italic')],
                          ['underline', text('Sublinhado', 'Underline')],
                        ] as const
                      ).map(([key, label]) => (
                        <label className={styles.row} key={key}>
                          <input
                            type="checkbox"
                            checked={preferences.nameStyle[key]}
                            disabled={busy}
                            onChange={(event) =>
                              updatePreference('nameStyle', {
                                ...preferences.nameStyle,
                                [key]: event.target.checked,
                              })
                            }
                          />
                          {label}
                        </label>
                      ))}
                    </div>
                    <button
                      className={styles.button}
                      type="button"
                      disabled={busy}
                      onClick={() =>
                        updatePreference('nameStyle', {
                          color: null,
                          bold: false,
                          italic: false,
                          underline: false,
                        })
                      }
                    >
                      {text('Restaurar padrão', 'Restore default')}
                    </button>
                  </div>
                </ContextPopover>
              )}
            </div>
          </div>
          <span className={styles.flags}>
            {selectedFlags.map((flag) => (
              <ProfileFlag key={flag} code={flag} />
            ))}
          </span>
          {title && <ProfileTitle title={title} />}
          {editing && (
            <ContextPopover
              label={text('Escolher bandeiras', 'Choose flags')}
              triggerIcon={<Plus size={14} />}
              disabled={busy}
            >
              <FlagSelector
                value={flagsOf(preferences)}
                onChange={(flags) =>
                  setPreferences((current) => ({ ...current, flags, flag: flags[0] || null }))
                }
              />
            </ContextPopover>
          )}
        </div>
        <p className={styles.username}>@{profile.username}</p>
        {editing ? (
          <div>
            <label className={styles.field}>
              <span className={styles.editAnchor}>
                {text('Biografia', 'Bio')} <Pencil size={12} aria-hidden="true" />
              </span>
              <MentionTextarea
                className={styles.textarea}
                rows={2}
                maxLength={500}
                value={basics.bio || ''}
                onValueChange={(value) =>
                  setBasics((current) => ({ ...current, bio: value || null }))
                }
                disabled={saving}
              />
            </label>
            <div
              className={styles.socialModeSelector}
              role="group"
              aria-label={text('Redes sociais na descrição', 'Social accounts in bio')}
            >
              <span className={styles.socialSelectorTitle}>
                {text('Redes sociais na descrição:', 'Social accounts in bio')}
              </span>
              <div className={styles.socialPills}>
                <button
                  type="button"
                  className={`${styles.socialPill} ${socialMode === 'none' ? styles.socialPillActive : ''}`}
                  onClick={() => {
                    setSocialMode('none');
                    setBasics((current) => ({
                      ...current,
                      github_username: null,
                      discord_username: null,
                    }));
                  }}
                  disabled={saving}
                >
                  {text('Nenhuma', 'None')}
                </button>
                <button
                  type="button"
                  className={`${styles.socialPill} ${socialMode === 'github' ? styles.socialPillActive : ''}`}
                  onClick={() => {
                    setSocialMode('github');
                    setBasics((current) => ({ ...current, discord_username: null }));
                  }}
                  disabled={saving}
                >
                  <GitHubIcon className={styles.pillIcon} />
                  GitHub
                </button>
                <button
                  type="button"
                  className={`${styles.socialPill} ${socialMode === 'discord' ? styles.socialPillActive : ''}`}
                  onClick={() => {
                    setSocialMode('discord');
                    setBasics((current) => ({ ...current, github_username: null }));
                  }}
                  disabled={saving}
                >
                  <DiscordIcon className={styles.pillIcon} />
                  Discord
                </button>
                <button
                  type="button"
                  className={`${styles.socialPill} ${socialMode === 'both' ? styles.socialPillActive : ''}`}
                  onClick={() => {
                    setSocialMode('both');
                  }}
                  disabled={saving}
                >
                  <span className={styles.bothIcons}>
                    <GitHubIcon className={styles.pillIcon} />
                    <DiscordIcon className={styles.pillIcon} />
                  </span>
                  {text('Ambos', 'Both')}
                </button>
              </div>
              {(socialMode === 'github' || socialMode === 'both') && (
                <div className={styles.socialFields}>
                  <label className={styles.field}>
                    <span className={styles.socialInputLabel}>
                      <GitHubIcon className={styles.socialFieldIcon} />
                      <span>{text('Usuário do GitHub', 'GitHub username')}</span>
                    </span>
                    <input
                      className={styles.input}
                      placeholder={text('ex: killua', 'e.g. killua')}
                      maxLength={39}
                      value={basics.github_username || ''}
                      onChange={(event) =>
                        setBasics((current) => ({
                          ...current,
                          github_username: event.target.value.replace(/^@/, '').trim() || null,
                        }))
                      }
                      disabled={saving}
                    />
                  </label>
                  {socialMode === 'both' && (
                    <label className={styles.field}>
                      <span className={styles.socialInputLabel}>
                        <DiscordIcon className={styles.socialFieldIcon} />
                        <span>{text('Usuário do Discord', 'Discord username')}</span>
                      </span>
                      <input
                        className={styles.input}
                        placeholder={text(
                          'ex: killua ou killua#0001',
                          'e.g. killua or killua#0001'
                        )}
                        maxLength={100}
                        value={basics.discord_username || ''}
                        onChange={(event) =>
                          setBasics((current) => ({
                            ...current,
                            discord_username: event.target.value.trim() || null,
                          }))
                        }
                        disabled={saving}
                      />
                    </label>
                  )}
                </div>
              )}
              {socialMode === 'discord' && (
                <div className={styles.socialFields}>
                  <label className={styles.field}>
                    <span className={styles.socialInputLabel}>
                      <DiscordIcon className={styles.socialFieldIcon} />
                      <span>{text('Usuário do Discord', 'Discord username')}</span>
                    </span>
                    <input
                      className={styles.input}
                      placeholder={text('ex: killua ou killua#0001', 'e.g. killua or killua#0001')}
                      maxLength={100}
                      value={basics.discord_username || ''}
                      onChange={(event) =>
                        setBasics((current) => ({
                          ...current,
                          discord_username: event.target.value.trim() || null,
                        }))
                      }
                      disabled={saving}
                    />
                  </label>
                </div>
              )}
            </div>
          </div>
        ) : (
          activeBasics.bio && <p className={styles.bio}>{parseMentions(activeBasics.bio)}</p>
        )}
        <div className={styles.meta}>
          {activeBasics.institution && (
            <span>
              <MapPin size={13} aria-hidden="true" />
              {activeBasics.institution}
            </span>
          )}
          {activeBasics.pronouns && <span>{activeBasics.pronouns}</span>}
          {activeBasics.github_username && (
            <a
              href={`https://github.com/${encodeURIComponent(activeBasics.github_username)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialMetaLink}
              title={`GitHub: @${activeBasics.github_username}`}
              aria-label={text(
                `GitHub de ${activeBasics.github_username}`,
                `GitHub account for ${activeBasics.github_username}`
              )}
            >
              <GitHubIcon className={styles.socialMetaIcon} />
              <span>@{activeBasics.github_username}</span>
            </a>
          )}
          {activeBasics.discord_username && (
            <span
              className={styles.socialMetaItem}
              title={`Discord: ${activeBasics.discord_username}`}
              aria-label={`Discord: ${activeBasics.discord_username}`}
            >
              <DiscordIcon className={styles.socialMetaIcon} />
              <span>{activeBasics.discord_username}</span>
            </span>
          )}
          {activePreferences.socialLinks?.map((link, index) => (
            <a
              key={`${link.url}-${index}`}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Link2 size={12} aria-hidden="true" />
              {link.label}
            </a>
          ))}
          {editing && (
            <ContextPopover
              label={text('Editar informações e links', 'Edit info and links')}
              triggerIcon={<Pencil size={13} />}
              disabled={busy}
            >
              <div className={styles.popoverBody}>
                <h3 className={styles.popoverHeading}>
                  {text('Informações e links', 'Info and links')}
                </h3>
                {(
                  [
                    [
                      'institution',
                      text('Instituição ou localização', 'Institution or location'),
                      100,
                    ],
                    ['pronouns', text('Pronomes', 'Pronouns'), 40],
                    ['github_username', text('Usuário do GitHub', 'GitHub username'), 100],
                    ['discord_username', text('Usuário do Discord', 'Discord username'), 100],
                  ] as const
                ).map(([key, label, max]) => (
                  <label className={styles.field} key={key}>
                    <span className={styles.socialInputLabel}>
                      {key === 'github_username' && (
                        <GitHubIcon className={styles.socialFieldIcon} />
                      )}
                      {key === 'discord_username' && (
                        <DiscordIcon className={styles.socialFieldIcon} />
                      )}
                      <span>{label}</span>
                    </span>
                    <input
                      className={styles.input}
                      value={basics[key] || ''}
                      maxLength={max}
                      onChange={(event) => {
                        const val = event.target.value;
                        const cleaned =
                          key === 'github_username' ? val.replace(/^@/, '').trim() : val.trim();
                        setBasics((current) => {
                          const updated = { ...current, [key]: cleaned || null };
                          if (updated.github_username && updated.discord_username)
                            setSocialMode('both');
                          else if (updated.github_username) setSocialMode('github');
                          else if (updated.discord_username) setSocialMode('discord');
                          else setSocialMode('none');
                          return updated;
                        });
                      }}
                    />
                  </label>
                ))}
                <label className={styles.field}>
                  {text('Data de nascimento', 'Date of birth')}
                  <input
                    className={styles.input}
                    type="date"
                    value={basics.birthday || ''}
                    onChange={(event) =>
                      setBasics((current) => ({ ...current, birthday: event.target.value || null }))
                    }
                  />
                  <small>
                    {text(
                      'A data continua privada, de acordo com as permissões do perfil.',
                      'Your birth date stays private according to your profile permissions.'
                    )}
                  </small>
                </label>
                {(preferences.socialLinks || []).map((link, index) => (
                  <div className={styles.studyEdit} key={index}>
                    <label className={styles.field}>
                      {text('Nome do link', 'Link name')} {index + 1}
                      <input
                        className={styles.input}
                        value={link.label}
                        maxLength={30}
                        onChange={(event) =>
                          updatePreference(
                            'socialLinks',
                            (preferences.socialLinks || []).map((item, i) =>
                              i === index ? { ...item, label: event.target.value } : item
                            )
                          )
                        }
                      />
                    </label>
                    <label className={styles.field}>
                      {text('Endereço HTTPS', 'HTTPS address')}
                      <input
                        className={styles.input}
                        type="url"
                        value={link.url}
                        onChange={(event) =>
                          updatePreference(
                            'socialLinks',
                            (preferences.socialLinks || []).map((item, i) =>
                              i === index ? { ...item, url: event.target.value } : item
                            )
                          )
                        }
                      />
                    </label>
                    <button
                      type="button"
                      className={styles.subtleButton}
                      onClick={() =>
                        updatePreference(
                          'socialLinks',
                          (preferences.socialLinks || []).filter((_, i) => i !== index)
                        )
                      }
                    >
                      <Trash2 size={13} />
                      {text('Remover link', 'Remove link')}
                    </button>
                  </div>
                ))}
                {(preferences.socialLinks?.length || 0) < 5 && (
                  <button
                    className={styles.button}
                    type="button"
                    onClick={() =>
                      updatePreference('socialLinks', [
                        ...(preferences.socialLinks || []),
                        { label: '', url: '' },
                      ])
                    }
                  >
                    <Plus size={13} />
                    {text('Adicionar link', 'Add link')}
                  </button>
                )}
              </div>
            </ContextPopover>
          )}
          {editing && (
            <ContextPopover
              label={text('Cores do perfil', 'Profile colors')}
              triggerIcon={<Palette size={13} />}
              disabled={busy}
            >
              <div className={styles.popoverBody}>
                <h3 className={styles.popoverHeading}>
                  {text('Cores do perfil', 'Profile colors')}
                </h3>
                <p className={styles.help}>
                  {text(
                    'A aparência é aplicada somente ao seu perfil.',
                    'These colors apply only to your profile.'
                  )}
                </p>
                {(
                  [
                    ['backgroundColor', text('Fundo', 'Background')],
                    ['cardColor', text('Cartões', 'Cards')],
                    ['borderColor', text('Bordas', 'Borders')],
                    ['accentColor', text('Destaque', 'Accent')],
                    ['secondaryColor', text('Texto secundário', 'Secondary text')],
                    ['buttonColor', text('Botões', 'Buttons')],
                  ] as const
                ).map(([key, label]) => (
                  <div className={styles.appearanceColor} key={key}>
                    <label className={styles.field} style={{ flex: 1 }}>
                      {label}
                    </label>
                    <ColorPalette
                      aria-label={text(`Selecionar cor: ${label}`, `Choose color: ${label}`)}
                      value={
                        /^#[\da-f]{6}$/i.test(preferences.appearance[key] || '')
                          ? preferences.appearance[key]!
                          : '#0083fe'
                      }
                      onChange={(event) =>
                        updatePreference('appearance', {
                          ...preferences.appearance,
                          [key]: event.target.value,
                        })
                      }
                    />
                  </div>
                ))}
                <button
                  className={styles.button}
                  type="button"
                  onClick={() =>
                    updatePreference('appearance', {
                      backgroundColor: null,
                      cardColor: null,
                      borderColor: null,
                      accentColor: null,
                      secondaryColor: null,
                      buttonColor: null,
                    })
                  }
                >
                  {text('Restaurar aparência padrão', 'Restore default appearance')}
                </button>
              </div>
            </ContextPopover>
          )}
        </div>
        <div className={styles.followCounts}>
          <button type="button" onClick={onShowFollowing} className={styles.followCount}>
            <strong>{followingCount.toLocaleString(locale)}</strong> {text('Seguindo', 'Following')}
          </button>
          <button type="button" onClick={onShowFollowers} className={styles.followCount}>
            <strong>{followers.toLocaleString(locale)}</strong> {text('Seguidores', 'Followers')}
          </button>
        </div>
        {followedBy && followedBy.length > 0 && (
          <div className={styles.followedBy}>
            <div className={styles.followedByAvatars}>
              {followedBy.slice(0, 3).map((item, index) => (
                <Link
                  key={item.id}
                  href={`/profile/${item.username}`}
                  className={styles.followedByAvatar}
                  style={{ zIndex: 3 - index }}
                  title={item.name || item.username}
                >
                  {item.avatar_url ? (
                    <img src={item.avatar_url} alt={item.name || item.username} />
                  ) : (
                    <span>{(item.name || item.username).slice(0, 2).toUpperCase()}</span>
                  )}
                </Link>
              ))}
            </div>
            <p className={styles.followedByText}>
              <span>{text('Seguido por ', 'Followed by ')}</span>
              {followedBy.slice(0, 2).map((item, idx) => (
                <span key={item.id}>
                  {idx > 0 && text(' e ', ' and ')}
                  <Link href={`/profile/${item.username}`} className={styles.followedByLink}>
                    {item.name || item.username}
                  </Link>
                </span>
              ))}
              {followers > 2 && (
                <span>
                  {text(
                    ` e outros ${(followers - 2).toLocaleString(locale)}`,
                    ` and ${(followers - 2).toLocaleString(locale)} others`
                  )}
                </span>
              )}
            </p>
          </div>
        )}

        {(activePreferences.tags.length > 0 || editing) && (
          <section
            className={styles.section}
            aria-label={text('Tags e hobbies', 'Tags and hobbies')}
          >
            <div className={styles.sectionHeader}>
              <Tags size={14} aria-hidden="true" />
              <h2>{text('Tags e hobbies', 'Tags and hobbies')}</h2>
              {editing && (
                <ContextPopover
                  label={text('Adicionar ou editar tags', 'Add or edit tags')}
                  triggerText={text('+ Adicionar tag', '+ Add tag')}
                  disabled={busy}
                >
                  <div className={styles.popoverBody}>
                    <h3 className={styles.popoverHeading}>
                      {text('Tags e hobbies', 'Tags and hobbies')}
                    </h3>
                    <div className={styles.row}>
                      <input
                        className={styles.input}
                        aria-label={text('Pesquisar ou criar tag', 'Search or create a tag')}
                        placeholder={text('Pesquisar ou criar tag', 'Search or create a tag')}
                        value={tagInput}
                        maxLength={24}
                        onChange={(event) => setTagInput(event.target.value)}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter') {
                            event.preventDefault();
                            addTag();
                          }
                        }}
                      />
                      <button
                        className={styles.button}
                        type="button"
                        onClick={() => addTag()}
                        disabled={preferences.tags.length >= 10}
                      >
                        {text('Adicionar', 'Add')}
                      </button>
                    </div>
                    {tagSuggestions
                      .filter((tag) => !preferences.tags.includes(tag))
                      .map((tag) => (
                        <button
                          type="button"
                          className={styles.subtleButton}
                          key={tag}
                          onClick={() => addTag(tag)}
                        >
                          #{tag}
                        </button>
                      ))}
                    <p className={styles.help}>
                      {text(
                        'Até dez tags, com 2 a 24 caracteres. Arrume a ordem com as setas.',
                        'Add up to ten tags of 2 to 24 characters. Use the arrows to reorder them.'
                      )}
                    </p>
                    {preferences.tags.map((tag, index) => (
                      <TagEditor
                        key={`${index}`}
                        value={tag}
                        color={preferences.tagColors?.[tag] || '#0083fe'}
                        index={index}
                        count={preferences.tags.length}
                        onRename={(value) => {
                          const normalized = value.trim().replace(/^#/, '').toLowerCase();
                          if (
                            !/^[\p{L}\p{N}_+-]{2,24}$/u.test(normalized) ||
                            preferences.tags.some((item, i) => i !== index && item === normalized)
                          ) {
                            setError(
                              text(
                                'A tag deve ser única e ter de 2 a 24 caracteres válidos.',
                                'Use a unique tag of 2 to 24 valid characters.'
                              )
                            );
                            return;
                          }
                          const tags = preferences.tags.map((item, i) =>
                            i === index ? normalized : item
                          );
                          updateTags(tags, {
                            ...preferences.tagColors,
                            [normalized]: preferences.tagColors?.[tag] || '#0083fe',
                          });
                          setError('');
                        }}
                        onColor={(color) =>
                          updatePreference('tagColors', { ...preferences.tagColors, [tag]: color })
                        }
                        onMove={(direction) => {
                          const tags = [...preferences.tags];
                          [tags[index], tags[index + direction]] = [
                            tags[index + direction],
                            tags[index],
                          ];
                          updateTags(tags);
                        }}
                        onRemove={() => updateTags(preferences.tags.filter((_, i) => i !== index))}
                      />
                    ))}
                  </div>
                </ContextPopover>
              )}
            </div>
            <div className={styles.chips}>
              {activePreferences.tags.map((tag) => {
                const color = activePreferences.tagColors?.[tag];
                return (
                  <a
                    className={styles.chip}
                    href={`/explore?q=${encodeURIComponent(tag)}`}
                    key={tag}
                    style={
                      color
                        ? {
                            backgroundColor: `${color}1a`,
                            borderColor: `${color}55`,
                            color: readableColor(color, background || '#08090b'),
                          }
                        : undefined
                    }
                  >
                    {tag}
                  </a>
                );
              })}
            </div>
            {editing && activePreferences.tags.length === 0 && (
              <p className={styles.help}>
                {text('Mostre seus interesses com uma tag.', 'Share an interest with a tag.')}
              </p>
            )}
          </section>
        )}

        {(activeStudies.length > 0 || editing) && (
          <section
            className={styles.section}
            aria-label={text('Estudando atualmente', 'Currently studying')}
          >
            <div className={styles.sectionHeader}>
              <GraduationCap size={14} aria-hidden="true" />
              <h2>{text('Estudando atualmente', 'Currently studying')}</h2>
              {editing && (
                <ContextPopover
                  label={text('Editar estudos', 'Edit studies')}
                  triggerIcon={<Pencil size={13} />}
                  disabled={busy}
                >
                  <div className={styles.popoverBody}>
                    <h3 className={styles.popoverHeading}>
                      {text('Estudando atualmente', 'Currently studying')}
                    </h3>
                    {studiesOf(preferences).map((study, index) => (
                      <div className={styles.studyEdit} key={index}>
                        <label className={styles.field}>
                          {text('Assunto', 'Subject')} {index + 1}
                          <input
                            className={styles.input}
                            value={study.subject}
                            maxLength={60}
                            onChange={(event) =>
                              updateStudy(index, { subject: event.target.value })
                            }
                          />
                        </label>
                        <label className={styles.field}>
                          {text('Descrição curta', 'Short description')}
                          <input
                            className={styles.input}
                            value={study.description || ''}
                            maxLength={120}
                            onChange={(event) =>
                              updateStudy(index, { description: event.target.value || null })
                            }
                          />
                        </label>
                        <div className={styles.row}>
                          <label className={styles.field} style={{ flex: 1 }}>
                            Status
                            <select
                              className={styles.select}
                              value={study.status}
                              onChange={(event) =>
                                updateStudy(index, {
                                  status: event.target.value as Study['status'],
                                })
                              }
                            >
                              <option value="studying">{text('Estudando', 'Studying')}</option>
                              <option value="paused">{text('Pausado', 'Paused')}</option>
                              <option value="completed">{text('Concluído', 'Completed')}</option>
                            </select>
                          </label>
                          <label className={styles.field} style={{ width: 100 }}>
                            {text('Progresso (%)', 'Progress (%)')}
                            <input
                              className={styles.input}
                              type="number"
                              min="0"
                              max="100"
                              value={study.progress ?? ''}
                              placeholder={text('Opcional', 'Optional')}
                              onChange={(event) =>
                                updateStudy(index, {
                                  progress:
                                    event.target.value === '' ? null : Number(event.target.value),
                                })
                              }
                            />
                          </label>
                        </div>
                        <button
                          className={styles.subtleButton}
                          type="button"
                          onClick={() => {
                            const details = studiesOf(preferences).filter((_, i) => i !== index);
                            setPreferences((current) => ({
                              ...current,
                              studyDetails: details,
                              studies: details.map((item) => item.subject),
                            }));
                          }}
                        >
                          <Trash2 size={13} />
                          {text('Remover estudo', 'Remove study')}
                        </button>
                      </div>
                    ))}
                    {studiesOf(preferences).length < 3 && (
                      <button
                        className={styles.button}
                        type="button"
                        onClick={() => {
                          const details = [
                            ...studiesOf(preferences),
                            {
                              subject: '',
                              description: null,
                              progress: null,
                              status: 'studying' as const,
                            },
                          ];
                          setPreferences((current) => ({
                            ...current,
                            studyDetails: details,
                            studies: details.map((item) => item.subject),
                          }));
                        }}
                      >
                        <Plus size={13} />
                        {text('Adicionar assunto', 'Add subject')}
                      </button>
                    )}
                    <p className={styles.help}>
                      {text(
                        'O progresso é opcional e informado por você; não concede XP.',
                        'Progress is optional. You report it yourself and it earns no XP.'
                      )}
                    </p>
                  </div>
                </ContextPopover>
              )}
            </div>
            {activeStudies.map((study, index) => (
              <div className={styles.study} key={index}>
                <div className={styles.studyContent}>
                  <strong>{study.subject || text('Novo assunto', 'New subject')}</strong>
                  {study.description && <p>{study.description}</p>}
                  {study.progress !== null && (
                    <div
                      className={styles.progress}
                      role="progressbar"
                      aria-label={text(
                        `Progresso em ${study.subject}`,
                        `Progress in ${study.subject}`
                      )}
                      aria-valuenow={study.progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <span style={{ width: `${Math.min(100, Math.max(0, study.progress))}%` }} />
                    </div>
                  )}
                </div>
                <span className={styles.studyStatus}>
                  {study.status === 'paused'
                    ? text('Pausado', 'Paused')
                    : study.status === 'completed'
                      ? text('Concluído', 'Completed')
                      : text('Estudando', 'Studying')}
                  {study.progress !== null ? ` · ${study.progress}%` : ''}
                </span>
              </div>
            ))}
            {editing && activeStudies.length === 0 && (
              <p className={styles.help}>
                {text('Conte o que está aprendendo.', 'Share what you are learning.')}
              </p>
            )}
          </section>
        )}

        {(activePreferences.music || editing) && (
          <section
            className={styles.section}
            aria-label={text('Música do perfil', 'Profile music')}
          >
            <div className={styles.sectionHeader}>
              <Music2 size={14} aria-hidden="true" />
              <h2>{text('Música do perfil', 'Profile music')}</h2>
              {editing && (
                <ContextPopover
                  label={text('Editar música do perfil', 'Edit profile music')}
                  triggerIcon={<Pencil size={13} />}
                  disabled={busy}
                >
                  <MusicSelector
                    value={preferences.music}
                    onChange={(music) => updatePreference('music', music)}
                  />
                </ContextPopover>
              )}
            </div>
            {activePreferences.music ? (
              <SpotifyTrackCard music={activePreferences.music} />
            ) : (
              <p className={styles.help}>
                {text(
                  'Escolha uma música ou artista no Spotify.',
                  'Choose a song or artist on Spotify.'
                )}
              </p>
            )}
          </section>
        )}
        {editing && (
          <p className={styles.help} style={{ marginTop: 14 }}>
            {text(
              'Suas alterações ficam apenas na prévia até você salvar.',
              'Only you can see your changes until you save.'
            )}
          </p>
        )}
      </div>
    </section>
  );
}

function TagEditor({
  value,
  color,
  index,
  count,
  onRename,
  onColor,
  onMove,
  onRemove,
}: {
  value: string;
  color: string;
  index: number;
  count: number;
  onRename: (value: string) => void;
  onColor: (color: string) => void;
  onMove: (direction: number) => void;
  onRemove: () => void;
}) {
  const { text } = useLocalizedText();
  const [draft, setDraft] = useState(value);
  useEffect(() => setDraft(value), [value]);
  return (
    <div className={styles.tagRow}>
      <input
        className={styles.input}
        aria-label={text(`Editar tag ${value}`, `Edit tag ${value}`)}
        value={draft}
        maxLength={24}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={() => {
          if (draft !== value) onRename(draft);
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            event.preventDefault();
            onRename(draft);
          }
        }}
      />
      <ColorPalette
        aria-label={text(`Cor da tag ${value}`, `Tag color for ${value}`)}
        value={color}
        onChange={(event) => onColor(event.target.value)}
      />
      <span className={styles.tagControls}>
        <button
          type="button"
          className={styles.iconButton}
          aria-label={text(`Mover ${value} para cima`, `Move ${value} up`)}
          disabled={index === 0}
          onClick={() => onMove(-1)}
        >
          <ArrowUp size={12} />
        </button>
        <button
          type="button"
          className={styles.iconButton}
          aria-label={text(`Mover ${value} para baixo`, `Move ${value} down`)}
          disabled={index === count - 1}
          onClick={() => onMove(1)}
        >
          <ArrowDown size={12} />
        </button>
        <button
          type="button"
          className={styles.iconButton}
          aria-label={text(`Remover tag ${value}`, `Remove tag ${value}`)}
          onClick={onRemove}
        >
          <X size={12} />
        </button>
      </span>
    </div>
  );
}
