import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLocalizedText } from '../../i18n/useLocalizedText';
import type { CombatStats } from '../../lib/mundinho/equipment';
import { ITEMS, type AdventureState, type Avatar, type Item } from '../../lib/mundinho/types';
import { EquipmentInventory } from './EquipmentInventory';
import { EquipmentStore } from './EquipmentStore';
import { ItemCard } from './ItemCard';
import { Coin, PixelAvatar, PixelCreature } from './PixelArt';
import styles from './Store.module.css';

const WEARABLE = ['hair', 'outfit', 'accessory'];
const KIND: Record<string, [string, string]> = {
  title: ['Título', 'Title'],
  outfit: ['Roupa', 'Outfit'],
  hair: ['Cabelo', 'Hair'],
  accessory: ['Acessório', 'Accessory'],
  frame: ['Moldura', 'Frame'],
  effect: ['Efeito', 'Effect'],
};
/** The title changes how battles work, so it comes before the looks. */
const COSMETICS = [...ITEMS].sort(
  (a, b) => Number(b.category === 'title') - Number(a.category === 'title')
);

function CosmeticPreview({ item, avatar }: { item: Item; avatar: Avatar }) {
  if (item.category === 'title') return <PixelCreature kind="byte-bug" />;
  return (
    <span className={item.category === 'frame' ? styles.framed : undefined}>
      <PixelAvatar
        avatar={
          WEARABLE.includes(item.category) ? { ...avatar, [item.category]: item.value } : avatar
        }
        effect={item.category === 'effect'}
      />
    </span>
  );
}

interface StoreProps {
  view: 'store' | 'inventory';
  data: AdventureState | null;
  avatar: Avatar;
  stats: CombatStats;
  busy: boolean;
  /** A battle is in progress. */
  locked: boolean;
  confirming: string | null;
  onConfirmChange: (itemId: string | null) => void;
  onBuy: (itemId: string, equipment: boolean) => Promise<void>;
  onEquip: (itemId: string, remove: boolean, equipment: boolean) => void;
  onOpen: (view: 'store' | 'inventory' | 'wallet') => void;
}

/** Item store and inventory: same stage and same cards, so buying and wearing feel alike. */
export function Store({
  view,
  data,
  avatar,
  stats,
  busy,
  locked,
  confirming,
  onConfirmChange,
  onBuy,
  onEquip,
  onOpen,
}: StoreProps) {
  const { text, locale } = useLocalizedText();
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<'all' | 'battle' | 'looks'>('all');
  const inventory = data?.inventory ?? [];
  const equipped = data?.equipped ?? {};
  const coins = data?.coins ?? 0;
  const store = view === 'store';
  const looks = COSMETICS.filter((item) => store || inventory.includes(item.id));

  return (
    <div className={styles.store}>
      <div className={styles.stage} data-frame={equipped.frame || undefined}>
        <div className={styles.stageText}>
          <p>{text('Suas moedas', 'Your coins')}</p>
          <strong className={styles.balance}>
            <Coin />
            {coins.toLocaleString(locale)}
          </strong>
          <div className={styles.stageActions}>
            <button type="button" onClick={() => onOpen(store ? 'inventory' : 'store')}>
              {store
                ? text('Meu inventário', 'My inventory')
                : text('Ir para a loja', 'Go to the store')}
            </button>
            <button type="button" data-quiet="" onClick={() => onOpen('wallet')}>
              {text('Extrato', 'History')}
            </button>
          </div>
        </div>
        <div className={styles.floor} aria-hidden="true">
          <PixelAvatar avatar={avatar} effect={Boolean(equipped.effect)} />
        </div>
      </div>

      {store && (
        <div
          className={styles.filters}
          role="group"
          aria-label={text('Filtrar itens', 'Filter items')}
        >
          {(
            [
              ['all', text('Tudo', 'All')],
              ['battle', text('Batalha', 'Battle')],
              ['looks', text('Visual', 'Looks')],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => {
                onConfirmChange(null);
                setFilter(id);
              }}
            >
              {filter === id && (
                <motion.span
                  layoutId="store-filter"
                  className={styles.pill}
                  transition={
                    reduced ? { duration: 0 } : { type: 'spring', stiffness: 480, damping: 36 }
                  }
                />
              )}
              <span>{label}</span>
            </button>
          ))}
        </div>
      )}

      {store ? (
        filter !== 'looks' && (
          <EquipmentStore
            inventory={inventory}
            equipped={equipped}
            coins={coins}
            busy={!data || busy}
            locked={locked}
            confirming={confirming}
            onConfirmChange={onConfirmChange}
            onBuy={(item) => onBuy(item, true)}
            onEquip={(item, remove) => onEquip(item, remove, true)}
          />
        )
      ) : (
        <EquipmentInventory
          inventory={inventory}
          equipped={equipped}
          stats={stats}
          busy={busy}
          locked={locked}
          onEquip={(item, remove) => onEquip(item, remove, true)}
        />
      )}

      {looks.length > 0 && !(store && filter === 'battle') && (
        <section className={styles.section} aria-labelledby="ad-store-personalization-title">
          <h2 id="ad-store-personalization-title">
            {text('Títulos e visual', 'Titles and looks')}
          </h2>
          {store && (
            <p className={styles.lead}>
              {text(
                'Mudam a sua aparência. O Caça-bugs também ajuda na batalha.',
                'They change how you look. Bug Hunter also helps in battle.'
              )}
            </p>
          )}
          <div className={styles.grid}>
            {looks.map((item) => {
              const owned = inventory.includes(item.id);
              return (
                <ItemCard
                  key={item.id}
                  name={item.name}
                  rarity={item.rarity}
                  kind={text(...(KIND[item.category] ?? ['Item', 'Item']))}
                  description={item.description}
                  preview={<CosmeticPreview item={item} avatar={avatar} />}
                  owned={owned}
                  worn={
                    owned &&
                    (WEARABLE.includes(item.category)
                      ? avatar[item.category as keyof Avatar] === item.value
                      : equipped[item.category] === item.id)
                  }
                  busy={!data || busy}
                  onEquip={(remove) => onEquip(item.id, remove, false)}
                  offer={{
                    price: item.price,
                    coins,
                    confirming: confirming === item.id,
                    onConfirmChange: (open) => onConfirmChange(open ? item.id : null),
                    onBuy: () => void onBuy(item.id, false),
                  }}
                />
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
