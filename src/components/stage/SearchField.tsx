'use client';

import { useRef } from 'react';
import { Search, X, type LucideIcon } from 'lucide-react';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import styles from './SearchField.module.css';

export function SearchField({
  label,
  showLabel = false,
  placeholder,
  value,
  onChange,
  icon: Icon = Search,
  className = '',
}: {
  label: string;
  showLabel?: boolean;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  icon?: LucideIcon;
  className?: string;
}) {
  const { text } = useLocalizedText();
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className={`${styles.wrap} ${className}`}>
      {showLabel && (
        <span className={styles.label} aria-hidden="true">
          {label}
        </span>
      )}
      <div className={styles.field}>
        <Icon size={19} aria-hidden="true" />
        <input
          ref={input}
          type="search"
          autoComplete="off"
          aria-label={label}
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        {value && (
          <button
            type="button"
            aria-label={`${text('Apagar', 'Clear')}: ${label}`}
            onClick={() => {
              onChange('');
              input.current?.focus();
            }}
          >
            <X size={18} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
