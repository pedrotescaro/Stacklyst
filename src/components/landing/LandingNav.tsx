'use client';
import Link from 'next/link';
import { Globe, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { BrandLogo } from '../BrandLogo';
import { useLanguage } from '@/contexts/LanguageContext';
import s from './Landing.module.css';

export default function LandingNav({ signedIn }: { signedIn: boolean }) {
  const { isEnglish: en, t, toggleLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [open]);
  return (
    <header
      className={s.header}
      ref={header}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          menu.current?.focus();
        }
      }}
    >
      <a href="#top" onClick={() => setOpen(false)}>
        <BrandLogo size={29} className={s.brand} />
      </a>
      <div className={s.actions}>
        <button
          type="button"
          data-language-toggle
          className={s.lang}
          aria-label={en ? 'EN — Mudar para português' : 'PT — Switch to English'}
          onClick={toggleLanguage}
        >
          <Globe size={17} />
          {en ? 'EN' : 'PT'}
        </button>
        {!signedIn && <Link href="/login">{t.nav.login}</Link>}
        <Link className={s.signup} href={signedIn ? '/feed' : '/register'}>
          {signedIn ? t.nav.goToFeed : t.nav.signUp}
        </Link>
        <button
          type="button"
          ref={menu}
          aria-expanded={open}
          aria-controls="landing-links"
          aria-label="Menu"
          className={s.menu}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav id="landing-links" data-open={open} aria-label={en ? 'Main' : 'Principal'}>
        <a href="#challenge" onClick={() => setOpen(false)}>
          {en ? 'Try a challenge' : 'Desafio'}
        </a>
        <a href="#platform" onClick={() => setOpen(false)}>
          {en ? 'Platform' : 'Plataforma'}
        </a>
        <a href="#faq" onClick={() => setOpen(false)}>
          {en ? 'FAQ' : 'Dúvidas'}
        </a>
      </nav>
    </header>
  );
}
