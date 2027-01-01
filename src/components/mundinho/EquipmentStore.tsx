import {
  EQUIPMENT,
  EQUIPMENT_SLOTS,
  equipmentBonusLabel,
  equipmentPrice,
} from '../../lib/mundinho/equipment';
import { EquipmentSprite } from './EquipmentSprite';
import { ItemCard } from './ItemCard';
import { useLocalizedText } from '../../i18n/useLocalizedText';
import styles from './Store.module.css';

export function EquipmentStore({
  inventory,
  equipped,
  coins,
  busy,
  locked,
  confirming,
  onConfirmChange,
  onBuy,
  onEquip,
}: {
  inventory: string[];
  equipped: Record<string, string>;
  coins: number;
  busy: boolean;
  locked: boolean;
  confirming: string | null;
  onConfirmChange: (itemId: string | null) => void;
  onBuy: (itemId: string) => Promise<void>;
  onEquip: (itemId: string, remove: boolean) => void;
}) {
  const { text, language } = useLocalizedText();
  return (
    <section className={styles.section} aria-labelledby="ad-equipment-store-title">
      <h2 id="ad-equipment-store-title">{text('Equipamentos de batalha', 'Battle equipment')}</h2>
      <p className={styles.lead}>
        {text(
          'Deixam você mais forte. Também caem quando você vence criaturas.',
          'They make you stronger. Creatures also drop them when you win.'
        )}
      </p>
      {locked && (
        <p className={styles.locked}>
          {text(
            'Equipamentos podem ser trocados após encerrar a batalha.',
            'Equipment can be changed after the battle ends.'
          )}
        </p>
      )}
      <div className={styles.grid}>
        {EQUIPMENT.map((item) => (
          <ItemCard
            key={item.id}
            name={item.name}
            rarity={item.rarity}
            kind={EQUIPMENT_SLOTS[item.slot]}
            bonus={equipmentBonusLabel(item, language)}
            description={item.description}
            preview={<EquipmentSprite itemId={item.id} />}
            owned={inventory.includes(item.id)}
            worn={inventory.includes(item.id) && equipped[item.slot] === item.id}
            busy={busy}
            locked={locked}
            onEquip={(remove) => onEquip(item.id, remove)}
            offer={{
              price: equipmentPrice(item),
              coins,
              confirming: confirming === item.id,
              onConfirmChange: (open) => onConfirmChange(open ? item.id : null),
              onBuy: () => void onBuy(item.id),
            }}
          />
        ))}
      </div>
    </section>
  );
}
