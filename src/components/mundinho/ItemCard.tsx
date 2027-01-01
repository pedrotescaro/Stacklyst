import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import { useLocalizedText } from '../../i18n/useLocalizedText';
import { translateMundinho } from '../../lib/mundinho/i18n';
import { Coin } from './PixelArt';
import styles from './Store.module.css';

/** Actions of an item nobody owns yet: price first, then the confirmation in the same card. */
interface Offer {
  price: number;
  coins: number;
  confirming: boolean;
  onConfirmChange: (open: boolean) => void;
  onBuy: () => void;
}

interface ItemCardProps {
  /** Portuguese catalog texts; the card translates them. */
  name: string;
  rarity: string;
  description: string;
  kind: string;
  bonus?: string;
  preview: ReactNode;
  owned: boolean;
  worn: boolean;
  /** Waiting for a response. */
  busy: boolean;
  /** Equipment cannot be swapped in the middle of a battle. */
  locked?: boolean;
  onEquip: (remove: boolean) => void;
  offer?: Offer;
}

/** One item of the store or of the inventory. */
export function ItemCard({
  name,
  rarity,
  description,
  kind,
  bonus,
  preview,
  owned,
  worn,
  busy,
  locked = false,
  onEquip,
  offer,
}: ItemCardProps) {
  const { text, language } = useLocalizedText();
  const m = (value: string) => translateMundinho(value, language);
  const confirming = !owned && Boolean(offer?.confirming);
  const missing = offer ? Math.max(0, offer.price - offer.coins) : 0;

  return (
    <article className={styles.item} data-rarity={rarity} data-worn={worn || undefined}>
      <div className={styles.preview}>
        {preview}
        <span className={styles.rarity}>{m(rarity)}</span>
        {worn && (
          <span className={styles.worn}>
            <Check size={14} strokeWidth={3.5} aria-hidden="true" />
            {text('Em uso', 'In use')}
          </span>
        )}
      </div>
      <h3>{m(name)}</h3>
      <p className={styles.kind}>{m(kind)}</p>
      {bonus && <strong className={styles.bonus}>{bonus}</strong>}
      {!confirming && <p className={styles.description}>{m(description)}</p>}

      <div className={styles.actions}>
        {!owned && missing > 0 && (
          <small className={styles.missing}>
            {text(`Faltam ${missing} moedas`, `${missing} coins to go`)}
          </small>
        )}
        {owned ? (
          <button
            type="button"
            className={styles.key}
            data-tone={worn ? 'quiet' : 'blue'}
            disabled={busy || locked}
            aria-label={`${worn ? text('Desequipar', 'Unequip') : text('Equipar', 'Equip')} ${m(name)}`}
            onClick={() => onEquip(worn)}
          >
            {worn ? text('Desequipar', 'Unequip') : text('Equipar', 'Equip')}
          </button>
        ) : offer && confirming ? (
          <>
            <p className={styles.question}>
              {text(`Comprar por ${offer.price} moedas?`, `Buy for ${offer.price} coins?`)}
            </p>
            <button
              type="button"
              className={styles.key}
              data-tone="blue"
              disabled={busy || missing > 0}
              aria-label={text(
                `Confirmar compra de ${name} por ${offer.price} moedas`,
                `Confirm purchase of ${m(name)} for ${offer.price} coins`
              )}
              onClick={offer.onBuy}
            >
              {text('Confirmar', 'Confirm')}
            </button>
            <button
              type="button"
              className={styles.cancel}
              disabled={busy}
              onClick={() => offer.onConfirmChange(false)}
            >
              {text('Cancelar', 'Cancel')}
            </button>
          </>
        ) : offer ? (
          <button
            type="button"
            className={styles.key}
            data-tone={missing > 0 ? 'missing' : 'blue'}
            disabled={busy || missing > 0}
            aria-label={text(
              `Comprar ${name} por ${offer.price} moedas`,
              `Buy ${m(name)} for ${offer.price} coins`
            )}
            onClick={() => offer.onConfirmChange(true)}
          >
            <Coin />
            {offer.price}
          </button>
        ) : null}
      </div>
    </article>
  );
}
