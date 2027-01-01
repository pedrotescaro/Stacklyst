'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import { motion, useAnimate, useReducedMotion } from 'framer-motion';
import { Check, RotateCcw, RotateCw } from 'lucide-react';
import { ITEMS, type Avatar } from '../../lib/mundinho/types';
import HAIRSTYLES from '../../lib/mundinho/hairstyles.json';
import {
  avatarHairColor,
  LEGACY_HAIR_NAMES,
  NATURAL_HAIR_OPTIONS,
  withAvatarHairColor,
} from '../../lib/mundinho/hair-colors';
import { translateMundinho } from '../../lib/mundinho/i18n';
import { useLocalizedText } from '../../i18n/useLocalizedText';
import { ColorPalette, PROFILE_COLORS } from '../ColorPalette';
import { Coin, HAIR, OUTFIT, OUTFIT_SPECS, PixelAvatar, SKIN } from './PixelArt';
import { Portrait } from './Portrait';
import styles from './Wardrobe.module.css';

export type WardrobeCategory = 'skin' | 'eyes' | 'hair' | 'outfit' | 'accessory';

const FACING = ['down', 'right', 'up', 'left'];
const COUNTS: Record<WardrobeCategory, number> = {
  skin: SKIN.length,
  eyes: 5,
  hair: HAIRSTYLES.length,
  outfit: OUTFIT.length,
  accessory: 6,
};
const hairColors = [
  ...new Set([...HAIR, ...NATURAL_HAIR_OPTIONS.map((item) => item.color), ...PROFILE_COLORS]),
];
const hairColorNames = hairColors.map(
  (color) =>
    LEGACY_HAIR_NAMES[HAIR.indexOf(color)] ??
    NATURAL_HAIR_OPTIONS.find((item) => item.color === color)?.name ??
    color
);
/** How far a finger or the mouse travels to turn the character by one side. */
const TURN = 46;

export interface WardrobeProps {
  draft: Avatar;
  category: WardrobeCategory;
  inventory: readonly string[];
  name: string;
  assetBase?: string;
  /** Becomes true once the look was saved: the character celebrates with a full turn. */
  saved?: boolean;
  onDraft: (avatar: Avatar) => void;
  onCategory: (category: WardrobeCategory) => void;
  /** A piece the player does not own yet was chosen. */
  onLocked: () => void;
}

/** The character on stage, then one kind of piece at a time to dress them with. */
export function Wardrobe({
  draft,
  category,
  inventory,
  name,
  assetBase = '/assets/mundinho',
  saved = false,
  onDraft,
  onCategory,
  onLocked,
}: WardrobeProps) {
  const { text, isEnglish } = useLocalizedText();
  const m = (value: string) => (isEnglish ? translateMundinho(value, 'en') : value);
  const reduced = useReducedMotion();
  const id = useId();
  const [side, setSide] = useState(0);
  const [burst, setBurst] = useState(0);
  const [hero, animate] = useAnimate<HTMLDivElement>();
  const drag = useRef<number | null>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const turn = (step: number) => setSide((current) => (current + step + 4) % 4);

  // A new piece makes the character hop; retriggering replaces the hop in flight.
  const look = JSON.stringify(draft);
  const previous = useRef(look);
  useEffect(() => {
    if (previous.current === look) return;
    previous.current = look;
    if (reduced || !hero.current) return;
    setBurst((count) => count + 1);
    void animate(
      hero.current,
      { y: [0, -26, 0, 0], scaleX: [1, 0.95, 1.08, 1], scaleY: [1, 1.07, 0.9, 1] },
      { duration: 0.48, times: [0, 0.42, 0.78, 1], ease: 'easeOut' }
    );
  }, [animate, hero, look, reduced]);

  useEffect(() => {
    if (!saved || reduced) return;
    setBurst((count) => count + 1);
    let step = 0;
    const timer = window.setInterval(() => {
      step += 1;
      setSide(step % 4);
      if (step === 4) window.clearInterval(timer);
    }, 95);
    return () => {
      window.clearInterval(timer);
      setSide(0);
    };
  }, [reduced, saved]);

  const categories: Array<{ id: WardrobeCategory; label: string }> = [
    { id: 'skin', label: text('Corpo', 'Body') },
    { id: 'eyes', label: text('Olhos', 'Eyes') },
    { id: 'outfit', label: text('Roupas', 'Outfits') },
    { id: 'hair', label: text('Cabelo', 'Hair') },
    { id: 'accessory', label: text('Acessórios', 'Accessories') },
  ];
  const single = {
    skin: text('Corpo', 'Body'),
    eyes: text('Olhos', 'Eyes'),
    accessory: text('Acessório', 'Accessory'),
  };
  const pieceName = (index: number) =>
    category === 'outfit'
      ? m(OUTFIT_SPECS[index].name)
      : category === 'hair'
        ? text(HAIRSTYLES[index].name, HAIRSTYLES[index].nameEn)
        : null;

  const moveTab = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const index = categories.findIndex((item) => item.id === category);
    const next = (index + step + categories.length) % categories.length;
    onCategory(categories[next].id);
    tabs.current?.querySelectorAll('button')[next]?.focus();
  };

  return (
    <div className={`ad-avatar-editor-view ${styles.wardrobe}`}>
      <section className={styles.stage} aria-label={text('Seu personagem', 'Your character')}>
        <div
          className={styles.floor}
          onPointerDown={(event: PointerEvent) => {
            if ((event.target as Element).closest('button')) return;
            drag.current = event.clientX;
            event.currentTarget.setPointerCapture?.(event.pointerId);
          }}
          onPointerMove={(event: PointerEvent) => {
            if (drag.current === null) return;
            const moved = event.clientX - drag.current;
            if (Math.abs(moved) < TURN) return;
            drag.current = event.clientX;
            turn(moved > 0 ? 1 : -1);
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
        >
          <div className={`ad-avatar-preview-box ${styles.hero}`}>
            <div ref={hero} className={styles.body}>
              <PixelAvatar avatar={draft} direction={FACING[side]} />
            </div>
          </div>
          {burst > 0 && (
            <span key={burst} className={styles.burst} aria-hidden="true">
              {Array.from({ length: 8 }, (_, index) => (
                <i key={index} style={{ '--turn': `${index * 45 + 12}deg` } as CSSProperties} />
              ))}
            </span>
          )}
          <div className={styles.turns}>
            <button
              type="button"
              aria-label={text('Girar à esquerda', 'Rotate left')}
              onClick={() => turn(-1)}
            >
              <RotateCcw size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={text('Girar à direita', 'Rotate right')}
              onClick={() => turn(1)}
            >
              <RotateCw size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className={styles.portrait}>
          <Portrait avatar={draft} name={name} assetBase={assetBase} />
        </div>
      </section>

      <fieldset className={styles.gender}>
        <legend className="sr-only">{text('Gênero do personagem', 'Character gender')}</legend>
        {(
          [
            { value: 'masculine', label: text('Masculino', 'Masculine') },
            { value: 'feminine', label: text('Feminino', 'Feminine') },
          ] as const
        ).map((option) => {
          const checked = (draft.gender ?? 'masculine') === option.value;
          return (
            <label key={option.value} data-selected={checked}>
              {checked && (
                <motion.span
                  layoutId={`${id}-gender`}
                  className={styles.thumb}
                  transition={
                    reduced ? { duration: 0 } : { type: 'spring', stiffness: 460, damping: 34 }
                  }
                />
              )}
              <input
                type="radio"
                name={`${id}-gender`}
                value={option.value}
                checked={checked}
                onChange={() => onDraft({ ...draft, gender: option.value })}
              />
              <span>{option.label}</span>
            </label>
          );
        })}
      </fieldset>

      <div
        ref={tabs}
        className={styles.tabs}
        role="tablist"
        aria-label={text('Peças', 'Pieces')}
        onKeyDown={moveTab}
      >
        {categories.map((item) => (
          <button
            key={item.id}
            id={`${id}-${item.id}`}
            type="button"
            role="tab"
            aria-selected={category === item.id}
            aria-controls={`${id}-pieces`}
            tabIndex={category === item.id ? 0 : -1}
            onClick={() => onCategory(item.id)}
          >
            {category === item.id && (
              <motion.span
                layoutId={`${id}-tab`}
                className={styles.thumb}
                transition={
                  reduced ? { duration: 0 } : { type: 'spring', stiffness: 460, damping: 34 }
                }
              />
            )}
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <div
        id={`${id}-pieces`}
        role="tabpanel"
        aria-labelledby={`${id}-${category}`}
        className={styles.panel}
      >
        {category === 'hair' && (
          <section className={styles.colors} aria-labelledby={`${id}-color`}>
            <h2 id={`${id}-color`}>{text('Cor do cabelo', 'Hair color')}</h2>
            <ColorPalette
              aria-label={text('Cor do cabelo', 'Hair color')}
              className={styles.palette}
              colors={hairColors}
              names={hairColorNames.map(m)}
              value={avatarHairColor(draft)}
              onChange={(event) => onDraft(withAvatarHairColor(draft, event.target.value))}
            />
          </section>
        )}
        <div className={styles.pieces} key={category}>
          {Array.from({ length: COUNTS[category] }, (_, index) => {
            const selected = draft[category] === index;
            const item = ITEMS.find(
              (entry) => entry.category === category && entry.value === index
            );
            const locked = Boolean(item && !inventory.includes(item.id));
            const label =
              pieceName(index) ?? `${single[category as keyof typeof single]} ${index + 1}`;
            return (
              <button
                key={index}
                type="button"
                className={styles.piece}
                data-piece={index}
                data-locked={locked}
                aria-label={
                  locked
                    ? `${label}, ${text(`${item?.price} moedas na loja`, `${item?.price} coins in the store`)}`
                    : label
                }
                aria-pressed={selected}
                style={{ '--order': Math.min(index, 8) } as CSSProperties}
                onClick={() => (locked ? onLocked() : onDraft({ ...draft, [category]: index }))}
              >
                <span className={styles.preview} data-zoom={category === 'eyes'}>
                  {category === 'eyes' ? (
                    <Portrait
                      avatar={{ ...draft, eyes: index }}
                      name={label}
                      assetBase={assetBase}
                    />
                  ) : (
                    <PixelAvatar
                      avatar={
                        category === 'skin'
                          ? { ...draft, skin: index, hair: -1, outfit: -1, accessory: 0 }
                          : { ...draft, [category]: index }
                      }
                    />
                  )}
                </span>
                {pieceName(index) && <span className={styles.name}>{pieceName(index)}</span>}
                {locked && (
                  <span className={styles.price}>
                    <Coin /> {item?.price}
                  </span>
                )}
                {selected && (
                  <span className={styles.check}>
                    <Check size={16} strokeWidth={4} aria-hidden="true" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
