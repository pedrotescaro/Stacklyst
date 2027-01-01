'use client';

import { Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import styles from './LanguageToggle.module.css';

interface LanguageToggleProps {
  className?: string;
}

/** Shows the current language and switches to the other one. Same size as the header links. */
export function LanguageToggle({ className = '' }: LanguageToggleProps) {
  const { language, toggleLanguage } = useLanguage();
  const code = language === 'en' ? 'EN' : 'PT';
  const label = `${code}: ${language === 'en' ? 'Mudar para português' : 'Switch to English'}`;

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={label}
      title={label}
      className={`${styles.toggle} ${className}`}
      data-language-toggle
    >
      <Globe className={styles.globe} aria-hidden="true" />
      {/* A new key replays the entrance, so the code visibly changes. */}
      <span key={code} className={styles.code}>
        {code}
      </span>
    </button>
  );
}

export default LanguageToggle;
