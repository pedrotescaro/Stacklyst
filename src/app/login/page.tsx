'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { isSupabasePublicConfigured } from '@/lib/supabase/env';
import { isTemporaryAuthFailure } from '@/lib/supabase/auth-errors';
import { isAuthReachable } from '@/lib/supabase/reachable';
import { getAuthReturnPath, RECOVERY_LOGIN_EMAIL_KEY } from '@/lib/auth-redirect';
import { OAUTH_PROVIDER_LABELS, type OAuthProvider } from '@/lib/supabase/oauth';
import { Field, OAuthButtons, PasswordField } from '@/components/auth/AuthFields';
import { AuthShell } from '@/components/auth/AuthShell';
import styles from '@/components/auth/Auth.module.css';
import { useLanguage } from '@/contexts/LanguageContext';

export default function LoginPage() {
  const router = useRouter();
  const { isEnglish } = useLanguage();
  const copy = isEnglish
    ? {
        line: 'Good to see you.',
        heading: 'Log in to your account',
        subtitle: 'Continue your journey in the community',
        google: 'Sign in with Google',
        github: 'Sign in with GitHub',
        discord: 'Sign in with Discord',
        emailContinue: 'or continue with email',
        email: 'Email address',
        emailPlaceholder: 'you@email.com',
        password: 'Password',
        passwordPlaceholder: 'Enter your password',
        hidePassword: 'Hide password',
        showPassword: 'Show password',
        signingIn: 'Signing in...',
        signIn: 'Sign in',
        noAccount: "Don't have an account yet?",
        createAccount: 'Create your account',
        configError: 'Sign-in is temporarily unavailable. Please try again shortly.',
        oauthError: (provider: string) =>
          `Could not authenticate with ${provider}. Please try again.`,
        invalidCredentials: 'Invalid email or password.',
        emailNotConfirmed:
          'Confirm your email using the link we sent. You can request a new link below.',
        signInError: 'An error occurred while signing in. Please try again.',
      }
    : {
        line: 'Que bom te ver.',
        heading: 'Entre na sua conta',
        subtitle: 'Continue sua jornada na comunidade',
        google: 'Entrar com Google',
        github: 'Entrar com GitHub',
        discord: 'Entrar com Discord',
        emailContinue: 'ou continue com e-mail',
        email: 'Endereço de e-mail',
        emailPlaceholder: 'voce@email.com',
        password: 'Senha',
        passwordPlaceholder: 'Digite sua senha',
        hidePassword: 'Ocultar senha',
        showPassword: 'Mostrar senha',
        signingIn: 'Entrando...',
        signIn: 'Entrar',
        noAccount: 'Ainda não tem uma conta?',
        createAccount: 'Crie sua conta',
        configError:
          'O acesso está temporariamente indisponível. Tente novamente em alguns instantes.',
        oauthError: (provider: string) =>
          `Não foi possível autenticar com ${provider}. Tente novamente.`,
        invalidCredentials: 'E-mail ou senha inválidos.',
        emailNotConfirmed:
          'Confirme seu e-mail pelo link enviado. Você pode solicitar outro link abaixo.',
        signInError: 'Ocorreu um erro ao entrar. Tente novamente.',
      };
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [focused, setFocused] = useState<'email' | 'password' | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isAddAccount, setIsAddAccount] = useState(false);
  const [returnPath, setReturnPath] = useState('/feed');

  useEffect(() => {
    document.documentElement.classList.add('lp-landing-page');

    if (typeof window !== 'undefined') {
      const queryParams = new URLSearchParams(window.location.search);
      setIsAddAccount(queryParams.get('addAccount') === '1');
      setReturnPath(getAuthReturnPath(queryParams.get('next')));
      if (queryParams.get('passwordReset') === '1') {
        try {
          const recoveryEmail = sessionStorage.getItem(RECOVERY_LOGIN_EMAIL_KEY);
          sessionStorage.removeItem(RECOVERY_LOGIN_EMAIL_KEY);
          if (recoveryEmail) setEmail(recoveryEmail);
        } catch {
          /* Manual sign-in is available with browser storage disabled. */
        }
      }
      const queryError = queryParams.get('error');
      if (queryError) {
        setError(queryError);
      } else if (window.location.hash) {
        const hashParams = new URLSearchParams(window.location.hash.substring(1));
        const hashError = hashParams.get('error_description') || hashParams.get('error');
        if (hashError) {
          setError(decodeURIComponent(hashError.replace(/\+/g, ' ')));
        }
      }
    }

    return () => {
      document.documentElement.classList.remove('lp-landing-page');
    };
  }, []);

  const checkSupabaseConfig = () => {
    if (!isSupabasePublicConfigured()) {
      setError(copy.configError);
      return false;
    }
    return true;
  };

  // Save immediately before replacing the current browser session: the proxy
  // may have rotated its refresh token while the login page was loading.
  const preserveCurrentAccount = async () => {
    if (new URLSearchParams(window.location.search).get('addAccount') !== '1') return true;
    try {
      const response = await fetch('/api/auth/accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'save' }),
      });
      if (response.ok || response.status === 409) return true;
      const result = await response.json().catch(() => null);
      setError(result?.error || copy.signInError);
      return false;
    } catch {
      return true;
    }
  };

  const handleOAuthLogin = async (provider: OAuthProvider) => {
    setError(null);
    if (!checkSupabaseConfig()) return;

    try {
      if (!(await isAuthReachable())) {
        setError(copy.configError);
        return;
      }
      if (!(await preserveCurrentAccount())) return;
      if (new URLSearchParams(window.location.search).get('addAccount') === '1') {
        sessionStorage.removeItem('stacklyst_user');
      }
      const supabase = createClient();
      const callbackUrl = new URL('/api/auth/callback', window.location.origin);
      callbackUrl.searchParams.set('next', returnPath);
      if (new URLSearchParams(window.location.search).get('addAccount') === '1') {
        callbackUrl.searchParams.set('addAccount', '1');
      }
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: callbackUrl.toString(),
        },
      });

      if (oauthError) {
        setError(oauthError.message);
      }
    } catch (err) {
      console.error(err);
      setError(copy.oauthError(OAUTH_PROVIDER_LABELS[provider]));
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!checkSupabaseConfig()) return;

    setLoading(true);

    const trimmedEmail = email.trim().toLowerCase();

    try {
      if (!(await preserveCurrentAccount())) {
        setLoading(false);
        return;
      }
      const supabase = createClient();
      const { error: loginError } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (loginError) {
        let displayError = loginError.message;
        if (loginError.message === 'Invalid login credentials') {
          displayError = copy.invalidCredentials;
        } else if (loginError.message?.toLowerCase().includes('email not confirmed')) {
          displayError = copy.emailNotConfirmed;
        } else if (isTemporaryAuthFailure(loginError)) {
          displayError = copy.configError;
        }
        setError(displayError);
        setLoading(false);
        return;
      }

      if (new URLSearchParams(window.location.search).get('addAccount') === '1') {
        sessionStorage.removeItem('stacklyst_user');
        // Clear client caches belonging to the previous account.
        window.location.assign(returnPath);
      } else {
        router.push(returnPath);
        router.refresh();
      }
    } catch (err) {
      console.error(err);
      setError(copy.signInError);
      setLoading(false);
    }
  };

  // The robot looks away while a hidden password is typed.
  const mood = loading
    ? 'effort'
    : focused === 'password'
      ? passwordVisible
        ? 'prompt'
        : 'sleep'
      : focused === 'email'
        ? 'idle'
        : error
          ? 'oops'
          : 'prompt';

  return (
    <AuthShell
      page="login"
      title={
        isAddAccount
          ? isEnglish
            ? 'Add an existing account'
            : 'Adicionar uma conta existente'
          : copy.heading
      }
      description={
        isAddAccount
          ? isEnglish
            ? 'Log in with another account to switch between them anytime'
            : 'Entre com outra conta para alternar entre elas a qualquer momento'
          : copy.subtitle
      }
      line={copy.line}
      mood={mood}
      reading={focused === 'email' ? Math.min(1, email.length / 32) : null}
      done={[email.includes('@'), password.length > 0]}
    >
      {error && (
        <div role="alert" className={styles.alert}>
          {error}
        </div>
      )}

      <OAuthButtons
        labels={{ google: copy.google, github: copy.github, discord: copy.discord }}
        or={copy.emailContinue}
        onSelect={handleOAuthLogin}
      />

      <form onSubmit={handleLogin} className={styles.fields}>
        <Field
          id="email"
          name="username"
          type="email"
          label={copy.email}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          onFocus={() => setFocused('email')}
          onBlur={() => setFocused(null)}
          required
          autoComplete="username"
          placeholder={copy.emailPlaceholder}
        />
        <PasswordField
          id="password"
          name="password"
          label={copy.password}
          aside={
            <Link href="/forgot-password" className={styles.link}>
              {isEnglish ? 'Forgot password?' : 'Esqueci minha senha'}
            </Link>
          }
          show={copy.showPassword}
          hide={copy.hidePassword}
          onVisibleChange={setPasswordVisible}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          onFocus={() => setFocused('password')}
          onBlur={() => setFocused(null)}
          required
          autoComplete="current-password"
          placeholder={copy.passwordPlaceholder}
        />
        <button type="submit" disabled={loading} className={styles.submit}>
          {loading ? copy.signingIn : copy.signIn}
        </button>
      </form>

      <p className={styles.after}>
        {copy.noAccount}
        <Link
          href={
            returnPath === '/feed'
              ? '/register'
              : `/register?${new URLSearchParams({ next: returnPath })}`
          }
          className={styles.link}
        >
          {copy.createAccount}
        </Link>
      </p>
      <p className={styles.after} data-tight>
        {isEnglish ? 'Did not get the email?' : 'Não recebeu o e-mail?'}
        <Link href="/check-email" className={styles.link}>
          {isEnglish ? 'Resend confirmation' : 'Reenviar confirmação'}
        </Link>
      </p>
    </AuthShell>
  );
}
