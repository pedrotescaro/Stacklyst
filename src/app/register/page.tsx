'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { isSupabasePublicConfigured } from '@/lib/supabase/env';
import { isAuthReachable } from '@/lib/supabase/reachable';
import { getAuthReturnPath } from '@/lib/auth-redirect';
import { OAUTH_PROVIDER_LABELS, type OAuthProvider } from '@/lib/supabase/oauth';
import { Check } from 'lucide-react';
import { Field, OAuthButtons, PasswordField } from '@/components/auth/AuthFields';
import { AuthShell } from '@/components/auth/AuthShell';
import styles from '@/components/auth/Auth.module.css';
import { BrandReveal } from '@/components/BrandReveal';
import SiteEntryLoader from '@/components/landing/SiteEntryLoader';
import { useLanguage } from '@/contexts/LanguageContext';

export default function RegisterPage() {
  const router = useRouter();
  const { isEnglish } = useLanguage();
  const copy = isEnglish
    ? {
        line: 'Ready to code?',
        heading: 'Create your account',
        subtitle: 'Join the community today',
        google: 'Sign up with Google',
        github: 'Sign up with GitHub',
        discord: 'Sign up with Discord',
        emailContinue: 'or continue with email',
        username: 'Username',
        usernamePlaceholder: 'your_username',
        email: 'Email address',
        emailPlaceholder: 'you@email.com',
        password: 'Password',
        passwordPlaceholder: '6+ characters',
        confirmPassword: 'Confirm password',
        confirmPasswordPlaceholder: 'Repeat it',
        hidePassword: 'Hide password',
        showPassword: 'Show password',
        hideConfirmation: 'Hide confirmation',
        showConfirmation: 'Show confirmation',
        passwordsMatch: 'Passwords match',
        creating: 'Creating account...',
        create: 'Create account',
        hasAccount: 'Already have an account?',
        signIn: 'Sign in',
        configError: 'Sign-in is temporarily unavailable. Please try again shortly.',
        oauthError: (provider: string) =>
          `Could not authenticate with ${provider}. Please try again.`,
        passwordMismatch: 'Passwords do not match. Enter the same password in both fields.',
        accountError: 'Could not create your account.',
        automaticSignInError:
          'Your account was created, but automatic sign-in failed. Please sign in manually.',
        serverError: 'A server error occurred. Please try again.',
        loadingTitle: 'Creating your account...',
        loadingSubtitle: 'We’re preparing your Stacklyst profile',
      }
    : {
        line: 'Bora codar?',
        heading: 'Crie sua conta',
        subtitle: 'Junte-se à comunidade hoje',
        google: 'Cadastrar com Google',
        github: 'Cadastrar com GitHub',
        discord: 'Cadastrar com Discord',
        emailContinue: 'ou continue com e-mail',
        username: 'Nome de usuário',
        usernamePlaceholder: 'seu_usuario',
        email: 'Endereço de e-mail',
        emailPlaceholder: 'voce@email.com',
        password: 'Senha',
        passwordPlaceholder: '6+ caracteres',
        confirmPassword: 'Confirmar senha',
        confirmPasswordPlaceholder: 'Repita a senha',
        hidePassword: 'Ocultar senha',
        showPassword: 'Mostrar senha',
        hideConfirmation: 'Ocultar confirmação',
        showConfirmation: 'Mostrar confirmação',
        passwordsMatch: 'As senhas coincidem',
        creating: 'Criando conta...',
        create: 'Criar conta',
        hasAccount: 'Já tem uma conta?',
        signIn: 'Entrar',
        configError:
          'O acesso está temporariamente indisponível. Tente novamente em alguns instantes.',
        oauthError: (provider: string) =>
          `Não foi possível autenticar com ${provider}. Tente novamente.`,
        passwordMismatch: 'As senhas não coincidem. Digite a mesma senha nos dois campos.',
        accountError: 'Não foi possível criar sua conta.',
        automaticSignInError:
          'Sua conta foi criada, mas a entrada automática falhou. Entre manualmente.',
        serverError: 'Ocorreu um erro no servidor. Tente novamente.',
        loadingTitle: 'Criando sua conta...',
        loadingSubtitle: 'Estamos preparando seu perfil no Stacklyst',
      };
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmationVisible, setConfirmationVisible] = useState(false);
  const [focused, setFocused] = useState<'username' | 'email' | 'password' | 'confirmation' | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [successDestination, setSuccessDestination] = useState<string | null>(null);
  const [returnPath, setReturnPath] = useState('/feed');

  useEffect(() => {
    document.documentElement.classList.add('lp-landing-page');
    setReturnPath(getAuthReturnPath(new URLSearchParams(window.location.search).get('next')));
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

  const handleOAuthLogin = async (provider: OAuthProvider) => {
    setError(null);
    if (!checkSupabaseConfig()) return;

    try {
      if (!(await isAuthReachable())) {
        setError(copy.configError);
        return;
      }
      const supabase = createClient();
      const callbackUrl = new URL('/api/auth/callback', window.location.origin);
      callbackUrl.searchParams.set('next', returnPath);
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

  // A new account meets the robot first. Links that brought someone here still win, and
  // the social buttons keep `returnPath`, since people who already have an account use them.
  const afterSignup = returnPath === '/feed' ? '/onboarding' : returnPath;

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError(copy.passwordMismatch);
      return;
    }

    if (!checkSupabaseConfig()) return;

    setLoading(true);

    const trimmedUsername = username.trim();
    const trimmedEmail = email.trim().toLowerCase();

    try {
      // 1. Chamar nossa API customizada de cadastro
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: trimmedUsername,
          email: trimmedEmail,
          password,
          next: afterSignup,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || data.error || copy.accountError);
        setLoading(false);
        return;
      }

      if (data.requiresEmailConfirmation) {
        // Keep the address out of URLs, history and referrer logs.
        try {
          sessionStorage.setItem('stacklyst-confirmation-email', trimmedEmail);
        } catch {
          /* The confirmation page also accepts manual entry. */
        }
        setSuccessDestination(`/check-email?${new URLSearchParams({ next: afterSignup })}`);
        return;
      }

      router.push(afterSignup);
      router.refresh();
    } catch (err) {
      console.error(err);
      setError(copy.serverError);
      setLoading(false);
    }
  };

  if (successDestination) {
    return (
      <SiteEntryLoader
        onComplete={() => {
          router.push(successDestination);
          router.refresh();
        }}
      />
    );
  }

  const matches = confirmPassword.length > 0 && password === confirmPassword;
  // The robot looks away while a hidden password is typed.
  const hidden =
    (focused === 'password' && !passwordVisible) ||
    (focused === 'confirmation' && !confirmationVisible);
  const mood = loading
    ? 'effort'
    : matches
      ? 'happy'
      : hidden
        ? 'sleep'
        : focused === 'username' || focused === 'email'
          ? 'idle'
          : error && !focused
            ? 'oops'
            : 'prompt';
  const written = focused === 'username' ? username : focused === 'email' ? email : null;
  const watch = (field: NonNullable<typeof focused>) => ({
    onFocus: () => setFocused(field),
    onBlur: () => setFocused(null),
  });

  return (
    <AuthShell
      page="register"
      title={loading ? undefined : copy.heading}
      description={loading ? undefined : copy.subtitle}
      line={copy.line}
      mood={mood}
      reading={written === null ? null : Math.min(1, written.length / 32)}
      done={[username.trim().length > 1, email.includes('@'), password.length >= 6, matches]}
    >
      {loading ? (
        <BrandReveal title={copy.loadingTitle} subtitle={copy.loadingSubtitle} className="py-16" />
      ) : (
        <>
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

          <form onSubmit={handleRegister} className={styles.fields}>
            <Field
              id="username"
              type="text"
              label={copy.username}
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              {...watch('username')}
              required
              autoComplete="username"
              autoCapitalize="none"
              placeholder={copy.usernamePlaceholder}
            />
            <Field
              id="email"
              type="email"
              label={copy.email}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              {...watch('email')}
              required
              autoComplete="email"
              placeholder={copy.emailPlaceholder}
            />
            <div className={styles.pair}>
              <PasswordField
                id="password"
                label={copy.password}
                show={copy.showPassword}
                hide={copy.hidePassword}
                onVisibleChange={setPasswordVisible}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                {...watch('password')}
                required
                minLength={6}
                autoComplete="new-password"
                placeholder={copy.passwordPlaceholder}
              />
              <PasswordField
                id="confirmPassword"
                label={copy.confirmPassword}
                show={copy.showConfirmation}
                hide={copy.hideConfirmation}
                onVisibleChange={setConfirmationVisible}
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                {...watch('confirmation')}
                required
                minLength={6}
                autoComplete="new-password"
                placeholder={copy.confirmPasswordPlaceholder}
              />
            </div>
            {matches && (
              <p className={styles.match}>
                <Check size={18} strokeWidth={3} aria-hidden="true" /> {copy.passwordsMatch}
              </p>
            )}
            <button type="submit" className={styles.submit}>
              {copy.create}
            </button>
          </form>

          <p className={styles.after}>
            {copy.hasAccount}
            <Link
              href={
                returnPath === '/feed'
                  ? '/login'
                  : `/login?${new URLSearchParams({ next: returnPath })}`
              }
              className={styles.link}
            >
              {copy.signIn}
            </Link>
          </p>
        </>
      )}
    </AuthShell>
  );
}
