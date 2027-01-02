'use client';

import { useId, useMemo, useState } from 'react';
import Image from 'next/image';
import { Search, X } from 'lucide-react';
import { getProfileFlagCatalog } from '@/lib/profile-flags';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import styles from './ContextSelectors.module.css';

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR');
export function FlagSelector({
  value,
  onChange,
  disabled = false,
}: {
  value: string[];
  onChange: (value: string[]) => void;
  disabled?: boolean;
}) {
  const { text, locale } = useLocalizedText();
  const categories = [
    ['all', text('Todas', 'All')],
    ['countries', text('Países', 'Countries')],
    ['brazil', text('Estados do Brasil', 'Brazilian states')],
    ['pride', 'LGBTQIA+'],
    ['community', text('Comunidade', 'Community')],
  ] as const;
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [described, setDescribed] = useState<string | null>(null);
  const descriptionId = useId();
  const catalog = useMemo(() => getProfileFlagCatalog(locale), [locale]);
  const filtered = catalog.filter(
    (flag) =>
      (category === 'all' || flag.category === category) &&
      normalize(`${flag.label} ${flag.description} ${flag.id}`).includes(normalize(query.trim()))
  );
  const choose = (id: string) => {
    if (disabled) return;
    setDescribed(id);
    if (value.includes(id)) onChange(value.filter((flag) => flag !== id));
    else if (value.length < 3) onChange([...value, id]);
  };
  return (
    <div className={styles.selector}>
      <p className={styles.help}>
        {text(
          'Escolha até três bandeiras. A seleção é livre e não define sua identidade no Stacklyst.',
          'Choose up to three flags. Your choices do not define your identity on Stacklyst.'
        )}
      </p>
      <div
        className={styles.selectedFlags}
        aria-label={text('Bandeiras selecionadas', 'Selected flags')}
      >
        {value.map((id) => {
          const flag = catalog.find((flag) => flag.id === id);
          return flag ? (
            <button
              key={id}
              type="button"
              disabled={disabled}
              onClick={() => choose(id)}
              aria-label={text(`Remover bandeira ${flag.label}`, `Remove flag ${flag.label}`)}
            >
              <Image src={flag.imageUrl} alt="" width={25} height={18} unoptimized />
              <span>{flag.label}</span>
              <X size={13} aria-hidden="true" />
            </button>
          ) : null;
        })}
        <span className={styles.help} aria-live="polite">
          {value.length}/3
        </span>
      </div>
      <label className={styles.search}>
        <Search size={16} aria-hidden="true" />
        <input
          type="search"
          aria-label={text('Pesquisar bandeira', 'Search flags')}
          placeholder={text('Pesquisar bandeira', 'Search flags')}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <div
        className={styles.categories}
        aria-label={text('Categorias de bandeiras', 'Flag categories')}
      >
        {categories.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={category === id}
            onClick={() => setCategory(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={styles.flagGrid}>
        {filtered.map((flag) => (
          <button
            key={flag.id}
            type="button"
            aria-pressed={value.includes(flag.id)}
            disabled={disabled || (!value.includes(flag.id) && value.length >= 3)}
            onClick={() => choose(flag.id)}
            title={flag.description}
            aria-describedby={descriptionId}
            onFocus={() => setDescribed(flag.id)}
          >
            <Image src={flag.imageUrl} alt="" width={30} height={21} unoptimized />
            <span>{flag.label}</span>
          </button>
        ))}
      </div>
      <p id={descriptionId} className={styles.help} style={{ marginTop: 10, minHeight: '1.6em' }}>
        {catalog.find((flag) => flag.id === described)?.description ||
          text(
            'Selecione ou foque uma bandeira para ver sua descrição.',
            'Select or focus a flag to read its description.'
          )}
      </p>
      {!filtered.length && (
        <p className={styles.help} role="status">
          {text(
            'Nenhuma bandeira encontrada. Tente outro nome.',
            'No flags found. Try another name.'
          )}
        </p>
      )}
    </div>
  );
}
