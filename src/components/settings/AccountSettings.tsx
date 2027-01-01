'use client';

import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import Image from 'next/image';
import { AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import { BotSheet } from '@/components/BotSheet';
import { MentionTextarea } from '@/components/MentionTextarea';
import { useLanguage } from '@/contexts/LanguageContext';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { AVATAR_BACKGROUNDS, normalizeAvatarConfig } from '@/lib/avatar';
import { invalidateCurrentUser } from '@/lib/client/current-user';
import { USERNAME_COOLDOWN_MS } from '@/lib/username';
import styles from './Settings.module.css';

const readForm = (user: any) => ({
  username: (user.username ?? '') as string,
  bio: (user.bio ?? '') as string,
  institution: (user.institution ?? '') as string,
  github_username: (user.github_username ?? '') as string,
  discord_username: (user.discord_username ?? '') as string,
  banner_url: (user.banner_url ?? '') as string,
  pronouns: (user.pronouns ?? '') as string,
  birthday: (user.birthday ? String(user.birthday).split('T')[0] : '') as string,
  background: normalizeAvatarConfig(user.avatar_config, user.username).background,
});
type Form = ReturnType<typeof readForm>;

const cooldownEnd = (changedAt: string | null | undefined) =>
  changedAt ? new Date(changedAt).getTime() + USERNAME_COOLDOWN_MS : 0;

/** Settings → Your account: what other people see on the public profile. */
export function AccountSettings({ user, onSaved }: { user: any; onSaved: (user: any) => void }) {
  const { t } = useLanguage();
  const { text, locale } = useLocalizedText();
  const [form, setForm] = useState<Form>(() => readForm(user));
  const [baseline, setBaseline] = useState(() => JSON.stringify(readForm(user)));
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [availableAt, setAvailableAt] = useState<string | null>(() => {
    const end = cooldownEnd(user.username_changed_at);
    return end > Date.now() ? new Date(end).toISOString() : null;
  });

  useEffect(() => {
    if (!availableAt) return;
    const timer = window.setTimeout(
      () => setAvailableAt(null),
      Math.max(0, Date.parse(availableAt) - Date.now())
    );
    return () => window.clearTimeout(timer);
  }, [availableAt]);

  const dirty = JSON.stringify(form) !== baseline;
  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setSaved(false);
    setForm((current) => ({ ...current, [key]: value }));
  };

  const uploadBanner = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setUploading(true);
    setError(null);
    const failed = text('Não deu para enviar a imagem.', 'Could not upload the image.');
    try {
      const body = new FormData();
      body.append('file', file);
      const response = await fetch('/api/upload', { method: 'POST', body });
      const data = await response.json().catch(() => ({}));
      if (response.ok) set('banner_url', data.url);
      else setError(data.error || failed);
    } catch {
      setError(failed);
    } finally {
      setUploading(false);
    }
  };

  const save = async () => {
    setSaving(true);
    setError(null);
    setSaved(false);
    try {
      const { background, ...fields } = form;
      const username = form.username.trim().toLowerCase();
      const response = await fetch('/api/profile/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, username, avatar_config: { background } }),
      });
      const data = await response.json();
      if (response.ok) {
        const next = { ...form, username: data.username || username };
        setForm(next);
        setBaseline(JSON.stringify(next));
        if (data.username_changed_at)
          setAvailableAt(new Date(cooldownEnd(data.username_changed_at)).toISOString());
        invalidateCurrentUser();
        onSaved({ ...user, ...data, username: next.username });
        setSaved(true);
      } else {
        if (response.status === 429) setAvailableAt(data.usernameChangeAvailableAt || null);
        setError(data.error || t.settings.account.updateError);
      }
    } catch {
      setError(t.settings.account.internalError);
    } finally {
      setSaving(false);
    }
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const renamed = form.username.trim().toLowerCase() !== (user.username ?? '').toLowerCase();
    const end = cooldownEnd(user.username_changed_at);
    if (renamed && end > Date.now()) {
      setAvailableAt(new Date(end).toISOString());
      setError(
        text(
          'Você só pode mudar o nome de usuário de novo depois de 3 minutos.',
          'You can change your username again after 3 minutes.'
        )
      );
    } else if (renamed) {
      setError(null);
      setConfirming(true);
    } else void save();
  };

  const field = (
    id: 'institution' | 'github_username' | 'discord_username' | 'pronouns',
    label: string,
    placeholder: string,
    clean = (value: string) => value
  ) => (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="text"
        value={form[id]}
        placeholder={placeholder}
        onChange={(event) => set(id, clean(event.target.value))}
      />
    </div>
  );

  return (
    <>
      <form onSubmit={submit} className={styles.stack}>
        <section className={styles.card}>
          <h3>{text('Sobre você', 'About you')}</h3>
          <div className={styles.field}>
            <label htmlFor="username">{t.settings.account.username}</label>
            <input
              id="username"
              type="text"
              value={form.username}
              maxLength={30}
              autoCapitalize="none"
              spellCheck={false}
              aria-describedby="username-hint"
              onChange={(event) =>
                set('username', event.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ''))
              }
            />
            <p id="username-hint">
              {availableAt
                ? text(
                    `Dá para mudar de novo às ${new Date(availableAt).toLocaleTimeString(locale)}.`,
                    `You can change it again at ${new Date(availableAt).toLocaleTimeString(locale)}.`
                  )
                : text('Dá para mudar a cada 3 minutos.', 'You can change it every 3 minutes.')}
            </p>
          </div>
          <div className={styles.field}>
            <label htmlFor="bio">{t.settings.account.bio}</label>
            <MentionTextarea
              id="bio"
              rows={4}
              value={form.bio}
              onValueChange={(value) => set('bio', value)}
              placeholder={t.settings.account.bioPlaceholder}
            />
          </div>
          <div className={styles.pair}>
            {field(
              'pronouns',
              t.settings.account.pronouns,
              text('ele/dele, ela/dela, elu/delu', 'he/him, she/her, they/them')
            )}
            <div className={styles.field}>
              <label htmlFor="birthday">{t.settings.account.birthday}</label>
              <input
                id="birthday"
                type="date"
                value={form.birthday}
                onChange={(event) => set('birthday', event.target.value)}
              />
            </div>
          </div>
        </section>

        <section className={styles.card}>
          <h3>{text('Onde te encontrar', 'Where to find you')}</h3>
          {field('institution', t.settings.account.institution, 'USP, Vercel, freelancer')}
          <div className={styles.pair}>
            {field(
              'github_username',
              'GitHub',
              text('seu usuário no GitHub', 'your GitHub username'),
              (value) => value.replace(/[^a-zA-Z0-9-]/g, '')
            )}
            {field(
              'discord_username',
              'Discord',
              text('seu usuário no Discord', 'your Discord username')
            )}
          </div>
        </section>

        <section className={styles.card}>
          <h3>{text('Capa do perfil', 'Profile cover')}</h3>
          <div
            className={styles.cover}
            style={{ backgroundColor: AVATAR_BACKGROUNDS[form.background] }}
          >
            {form.banner_url && (
              <Image
                src={form.banner_url}
                alt={t.settings.account.bannerPreview}
                width={800}
                height={140}
              />
            )}
          </div>
          <div className={styles.row}>
            <input
              type="file"
              accept="image/*"
              onChange={uploadBanner}
              className={styles.hiddenInput}
              id="settings-banner-upload"
            />
            <label htmlFor="settings-banner-upload" className={styles.button} data-quiet="">
              {uploading
                ? t.settings.account.uploadingBanner
                : text('Escolher imagem', 'Choose image')}
            </label>
            {form.banner_url && (
              <button
                type="button"
                className={styles.button}
                data-quiet=""
                onClick={() => set('banner_url', '')}
              >
                {text('Tirar imagem', 'Remove image')}
              </button>
            )}
          </div>
          <div
            className={styles.colors}
            role="group"
            aria-label={text('Cor da capa', 'Cover color')}
          >
            {AVATAR_BACKGROUNDS.map((color, index) => {
              const on = form.background === index && !form.banner_url;
              return (
                <button
                  key={color}
                  type="button"
                  aria-label={`${text('Cor da capa', 'Cover color')} ${index + 1}`}
                  aria-pressed={on}
                  style={{ backgroundColor: color }}
                  onClick={() => {
                    set('background', index);
                    set('banner_url', '');
                  }}
                >
                  {on && <Check size={22} strokeWidth={3.5} aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </section>

        <SaveBar
          error={error}
          saved={saved ? t.settings.account.saved : ''}
          active={dirty || saving}
        >
          <button type="submit" className={styles.button} disabled={!dirty || saving || uploading}>
            {saving ? t.settings.account.saving : t.settings.account.saveChanges}
          </button>
        </SaveBar>
      </form>

      <AnimatePresence>
        {confirming && (
          <BotSheet
            mood="prompt"
            title={text(`Virar @${form.username}?`, `Become @${form.username}?`)}
            onClose={() => setConfirming(false)}
          >
            <p>
              {text(
                'Depois disso, só dá para mudar de novo em 3 minutos.',
                'After that, you can only change it again in 3 minutes.'
              )}
            </p>
            <button
              type="button"
              data-primary=""
              onClick={() => {
                setConfirming(false);
                void save();
              }}
            >
              {text('Mudar nome', 'Change name')}
            </button>
            <button type="button" onClick={() => setConfirming(false)}>
              {text('Cancelar', 'Cancel')}
            </button>
          </BotSheet>
        )}
      </AnimatePresence>
    </>
  );
}

/** Stays at hand while there is something to save, with the answer right beside the button. */
export function SaveBar({
  error,
  saved,
  active,
  children,
}: {
  error: string | null;
  saved: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={styles.saveBar} data-active={active || undefined}>
      {error ? (
        <p role="alert">{error}</p>
      ) : saved ? (
        <p role="status">
          <Check size={20} strokeWidth={3} aria-hidden="true" /> {saved}
        </p>
      ) : null}
      <div>{children}</div>
    </div>
  );
}
