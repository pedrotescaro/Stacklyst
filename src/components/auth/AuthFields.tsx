'use client';

import { useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import type { OAuthProvider } from '@/lib/supabase/oauth';
import { DiscordIcon, GitHubIcon, GoogleIcon } from './OAuthProviderIcons';
import styles from './Auth.module.css';

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  /** Shown at the end of the label line; after the field in the tab order. */
  aside?: ReactNode;
}

export function Field({ label, aside, ...input }: FieldProps) {
  return (
    <div className={styles.field}>
      <label htmlFor={input.id}>{label}</label>
      <input {...input} className={styles.input} />
      {aside && <div className={styles.aside}>{aside}</div>}
    </div>
  );
}

interface PasswordFieldProps extends Omit<FieldProps, 'type'> {
  show: string;
  hide: string;
  onVisibleChange?: (visible: boolean) => void;
}

export function PasswordField({
  label,
  aside,
  show,
  hide,
  onVisibleChange,
  ...input
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  return (
    <div className={styles.field}>
      <label htmlFor={input.id}>{label}</label>
      <div className={styles.password}>
        <input {...input} type={visible ? 'text' : 'password'} className={styles.input} />
        <button
          type="button"
          onClick={() => {
            setVisible(!visible);
            onVisibleChange?.(!visible);
          }}
          aria-label={visible ? hide : show}
          aria-pressed={visible}
          className={styles.eye}
        >
          {visible ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
      {aside && <div className={styles.aside}>{aside}</div>}
    </div>
  );
}

const PROVIDERS = [
  { id: 'google', name: 'Google', Icon: GoogleIcon },
  { id: 'github', name: 'GitHub', Icon: GitHubIcon },
  { id: 'discord', name: 'Discord', Icon: DiscordIcon },
] as const;

export function OAuthButtons({
  labels,
  or,
  onSelect,
}: {
  labels: Record<'google' | 'github' | 'discord', string>;
  or: string;
  onSelect: (provider: OAuthProvider) => void;
}) {
  return (
    <>
      <div className={styles.providers}>
        {PROVIDERS.map(({ id, name, Icon }) => (
          <button key={id} type="button" aria-label={labels[id]} onClick={() => onSelect(id)}>
            <Icon className={styles.providerIcon} />
            <span>{name}</span>
          </button>
        ))}
      </div>
      <p className={styles.or}>{or}</p>
    </>
  );
}
