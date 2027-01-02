'use client';

import { useState } from 'react';
import { ColorPalette } from '@/components/ColorPalette';
import type { ProfilePreferences } from '@/lib/profile-customization';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import styles from './InlineProfile.module.css';

type BannerColor = 'color' | 'secondaryColor';

export function BannerColorPicker({
  banner,
  disabled,
  onChange,
}: {
  banner: ProfilePreferences['banner'];
  disabled: boolean;
  onChange: (field: BannerColor, value: string) => void;
}) {
  const { text } = useLocalizedText();
  const [selected, setSelected] = useState<BannerColor>('color');
  const gradient = banner.mode === 'gradient';
  const active = gradient ? selected : 'color';

  return (
    <div className={styles.bannerColors}>
      {gradient ? (
        <div
          className={styles.bannerColorStops}
          role="group"
          aria-label={text('Cores do degradê', 'Gradient colors')}
        >
          {(
            [
              ['color', text('Primeira cor', 'First color')],
              ['secondaryColor', text('Segunda cor', 'Second color')],
            ] as const
          ).map(([field, label]) => (
            <button
              type="button"
              key={field}
              aria-pressed={active === field}
              aria-label={text(
                `Escolher ${label.toLowerCase()} do degradê`,
                `Select ${label.toLowerCase()} for the gradient`
              )}
              disabled={disabled}
              onClick={() => setSelected(field)}
            >
              <span style={{ backgroundColor: banner[field] }} aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      ) : (
        <p className={styles.bannerColorLabel}>{text('Cor do banner', 'Banner color')}</p>
      )}
      <ColorPalette
        className={styles.bannerPalette}
        aria-label={
          active === 'color'
            ? text('Cor do banner', 'Banner color')
            : text('Segunda cor do banner', 'Second banner color')
        }
        value={banner[active]}
        disabled={disabled}
        onChange={(event) => onChange(active, event.target.value)}
      />
    </div>
  );
}
