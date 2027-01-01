'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Field, PasswordField } from './AuthFields';
import { AuthShell } from './AuthShell';
import styles from './Auth.module.css';
import { getAuthReturnPath, RECOVERY_LOGIN_EMAIL_KEY } from '@/lib/auth-redirect';

export function AuthEmailFlow({ mode }: { mode: 'forgot' | 'reset' | 'confirmation' }) {
  const { isEnglish } = useLanguage();
  const text = (pt: string, en: string) => (isEnglish ? en : pt);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [visible, setVisible] = useState(false);
  const [focused, setFocused] = useState<'email' | 'password' | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [ready, setReady] = useState(mode !== 'reset');
  const [error, setError] = useState('');

  useEffect(() => {
    if (mode === 'confirmation') {
      try {
        setEmail(sessionStorage.getItem('stacklyst-confirmation-email') || '');
      } catch {
        /* Storage can be disabled. */
      }
    }
    if (mode !== 'reset') return;
    let active = true;
    void (async () => {
      try {
        const response = await fetch('/api/auth/reset-password', { cache: 'no-store' });
        const payload = response.ok ? await response.json() : null;
        if (!active) return;
        if (!response.ok) {
          setError(
            text(
              'Este link é inválido ou expirou. Solicite um novo e-mail de recuperação.',
              'This link is invalid or expired. Request a new recovery email.'
            )
          );
        } else {
          if (typeof payload?.email === 'string') setEmail(payload.email);
          setReady(true);
        }
      } catch {
        if (active)
          setError(
            text(
              'Não foi possível verificar o link. Solicite um novo e-mail.',
              'We could not verify this link. Request a new email.'
            )
          );
      }
    })();
    return () => {
      active = false;
    };
    // The auth check runs once for this flow, independently of language changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const title =
    mode === 'forgot'
      ? text('Recupere sua senha', 'Reset your password')
      : mode === 'reset'
        ? text('Escolha uma nova senha', 'Choose a new password')
        : text('Confirme seu e-mail', 'Confirm your email');
  const description =
    mode === 'forgot'
      ? text(
          'Enviaremos um link para você voltar à sua conta.',
          'We will email you a link to get back into your account.'
        )
      : mode === 'reset'
        ? text(
            'Use pelo menos 8 caracteres e uma senha que você ainda não usa.',
            'Use at least 8 characters and a password you do not use elsewhere.'
          )
        : text(
            'Abra o link enviado ao seu e-mail para ativar sua conta e entrar no feed. Se precisar, solicite outro abaixo.',
            'Open the link in your email to activate your account and enter the feed. You can request another below.'
          );

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (busy || !ready) return;
    setError('');
    if (mode === 'reset' && password !== confirmation) {
      setError(text('As senhas precisam ser iguais.', 'The passwords must match.'));
      return;
    }
    setBusy(true);
    try {
      if (mode === 'reset') {
        const updateResponse = await fetch('/api/auth/reset-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password }),
        });
        if (!updateResponse.ok)
          throw new Error(
            text(
              'Não foi possível alterar a senha. Solicite um novo link e tente novamente.',
              'We could not update your password. Request a new link and try again.'
            )
          );
        try {
          sessionStorage.removeItem('stacklyst_user');
          if (email) sessionStorage.setItem(RECOVERY_LOGIN_EMAIL_KEY, email);
        } catch {
          /* Recovery also works with browser storage disabled. */
        }
        setPassword('');
        setConfirmation('');
      } else {
        const response = await fetch(
          mode === 'forgot' ? '/api/auth/forgot-password' : '/api/auth/confirm-email',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email: email.trim().toLowerCase(),
              ...(mode === 'confirmation'
                ? {
                    action: 'resend',
                    next: getAuthReturnPath(
                      new URLSearchParams(window.location.search).get('next')
                    ),
                  }
                : {}),
            }),
          }
        );
        const payload = await response.json();
        if (!response.ok)
          throw new Error(
            payload.message ||
              payload.error ||
              text('Não foi possível enviar o e-mail.', 'We could not send the email.')
          );
      }
      setDone(true);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : text('Falha de conexão. Tente novamente.', 'Connection failed. Please try again.')
      );
    } finally {
      setBusy(false);
    }
  }

  const watch = (field: NonNullable<typeof focused>) => ({
    onFocus: () => setFocused(field),
    onBlur: () => setFocused(null),
  });
  const mood = busy
    ? 'effort'
    : done
      ? 'happy'
      : focused === 'password' && !visible
        ? 'sleep'
        : focused === 'email'
          ? 'idle'
          : error && !focused
            ? 'oops'
            : 'prompt';
  const passwordLabels = {
    show: text('Mostrar senha', 'Show password'),
    hide: text('Ocultar senha', 'Hide password'),
  };

  return (
    <AuthShell
      page="register"
      title={title}
      description={description}
      line={
        mode === 'confirmation'
          ? text('Falta só um clique.', 'One click to go.')
          : text('Acontece com todo mundo.', 'Happens to everyone.')
      }
      mood={mood}
      reading={focused === 'email' ? Math.min(1, email.length / 32) : null}
    >
      {error && (
        <div role="alert" className={styles.alert}>
          {error}
          {mode === 'reset' && (
            <Link href="/forgot-password">{text('Solicitar novo link', 'Request a new link')}</Link>
          )}
        </div>
      )}
      {done ? (
        <div role="status" className={styles.notice}>
          <p>
            {mode === 'reset'
              ? text(
                  'Senha alterada. Entre novamente com sua nova senha.',
                  'Password updated. Sign in again with your new password.'
                )
              : text(
                  'Se este endereço estiver cadastrado, o e-mail chegará em instantes. Confira também a pasta de spam.',
                  'If this address is registered, the email will arrive shortly. Check your spam folder too.'
                )}
          </p>
          {mode !== 'reset' && (
            <button
              type="button"
              onClick={() => setDone(false)}
              className={`${styles.link} ${styles.back}`}
            >
              {text('Tentar outro e-mail ou reenviar', 'Try another email or resend')}
            </button>
          )}
        </div>
      ) : (
        <form onSubmit={submit} className={styles.fields} aria-busy={busy} data-alone>
          {mode !== 'reset' ? (
            <Field
              id="recovery-email"
              type="email"
              label={text('Endereço de e-mail', 'Email address')}
              autoComplete="email"
              required
              maxLength={254}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              {...watch('email')}
              placeholder={text('voce@email.com', 'you@email.com')}
            />
          ) : (
            <>
              {email && (
                <Field
                  id="recovery-account"
                  name="username"
                  type="email"
                  label={text('E-mail da conta', 'Account email')}
                  autoComplete="username"
                  readOnly
                  value={email}
                />
              )}
              <PasswordField
                id="new-password"
                name="password"
                label={text('Nova senha', 'New password')}
                {...passwordLabels}
                onVisibleChange={setVisible}
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                {...watch('password')}
              />
              <Field
                id="confirm-new-password"
                name="password-confirmation"
                type={visible ? 'text' : 'password'}
                label={text('Confirme a nova senha', 'Confirm new password')}
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
                required
                value={confirmation}
                onChange={(event) => setConfirmation(event.target.value)}
                {...watch('password')}
              />
            </>
          )}
          <button type="submit" disabled={busy || !ready} className={styles.submit}>
            {busy
              ? text('Aguarde...', 'Please wait...')
              : mode === 'reset'
                ? text('Salvar nova senha', 'Save new password')
                : mode === 'forgot'
                  ? text('Enviar link por e-mail', 'Email me a reset link')
                  : text('Reenviar confirmação', 'Resend confirmation')}
          </button>
        </form>
      )}
      {mode === 'reset' && done ? (
        // Reload so authentication uses the cleared cookies and a fresh routing cache.
        <a href="/login?passwordReset=1" className={`${styles.link} ${styles.back}`}>
          <ArrowLeft size={18} aria-hidden="true" />
          {text('Entrar com a nova senha', 'Sign in with your new password')}
        </a>
      ) : (
        <Link
          href="/login"
          prefetch={mode !== 'reset' ? undefined : false}
          className={`${styles.link} ${styles.back}`}
        >
          <ArrowLeft size={18} aria-hidden="true" />
          {text('Voltar para o login', 'Back to sign in')}
        </Link>
      )}
    </AuthShell>
  );
}
