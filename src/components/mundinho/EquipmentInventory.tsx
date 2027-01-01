import {
  EQUIPMENT,
  EQUIPMENT_SLOTS,
  equipmentBonusLabel,
  hasBugHunterTitle,
  type CombatStats,
  type EquipmentSlot,
} from '../../lib/mundinho/equipment';
import { EquipmentSprite } from './EquipmentSprite';
import { ItemCard } from './ItemCard';
import { useLocalizedText } from '../../i18n/useLocalizedText';
import { translateMundinho } from '../../lib/mundinho/i18n';
import styles from './Store.module.css';

/** Drawn faded while the slot is empty, so it says what goes there. */
const SLOT_HINT: Record<EquipmentSlot, string> = {
  charm: 'gear-clover',
  armor: 'gear-wood',
  relic: 'gear-heart',
};

export function EquipmentInventory({
  inventory,
  equipped,
  stats,
  busy,
  locked,
  onEquip,
}: {
  inventory: string[];
  equipped: Record<string, string>;
  stats: CombatStats;
  busy: boolean;
  locked: boolean;
  onEquip: (itemId: string, remove: boolean) => void;
}) {
  const { text, language } = useLocalizedText();
  const m = (value: string) => translateMundinho(value, language);
  const owned = EQUIPMENT.filter((item) => inventory.includes(item.id));
  const effect: Record<EquipmentSlot, string> = {
    charm: text(`+${stats.luck} p.p. de sorte`, `+${stats.luck} pp luck`),
    armor: text(`−${stats.protection} por golpe`, `−${stats.protection} per hit`),
    relic: text(`${stats.maxHp} PV`, `${stats.maxHp} HP`),
  };
  return (
    <section
      className={styles.section}
      aria-label={text('Equipamentos de batalha', 'Battle equipment')}
    >
      <h2 id="ad-equipment-inventory-title">{text('Em uso na batalha', 'In use in battle')}</h2>
      <p className={styles.lead}>
        {text('Um item de cada tipo por vez.', 'One item of each type at a time.')}
      </p>
      <ul className={styles.slots}>
        {(Object.entries(EQUIPMENT_SLOTS) as [EquipmentSlot, string][]).map(([slot, label]) => {
          const item = owned.find((entry) => entry.slot === slot && equipped[slot] === entry.id);
          return (
            <li key={slot} data-empty={item ? undefined : ''}>
              <span className={styles.slotArt} aria-hidden="true">
                <EquipmentSprite itemId={item?.id ?? SLOT_HINT[slot]} />
              </span>
              <span className={styles.slotLabel}>{m(label)}</span>
              <strong>{item ? m(item.name) : text('Vazio', 'Empty')}</strong>
              {item && <span className={styles.slotEffect}>{effect[slot]}</span>}
            </li>
          );
        })}
      </ul>
      <p className={styles.odds}>
        {text('Golpe direto:', 'Direct hit:')} {stats.directChance}% ·{' '}
        {text('Exercício:', 'Exercise:')} {100 - stats.directChance}% ·{' '}
        {text('Chance de drop:', 'Drop chance:')} {stats.dropChance}%
      </p>
      {hasBugHunterTitle(inventory, equipped) && (
        <p className={styles.odds}>
          {text(
            'Caça-bugs equipado: exercícios de código são dispensados nas batalhas.',
            'Bug Hunter equipped: code exercises are skipped in battles.'
          )}
        </p>
      )}
      {locked && (
        <p className={styles.locked} role="status">
          {text(
            'Encerre a batalha para trocar amuletos, proteções ou relíquias.',
            'End the battle to swap charms, protections or relics.'
          )}
        </p>
      )}
      <h2>{text('Equipamentos guardados', 'Stored equipment')}</h2>
      {owned.length === 0 ? (
        <p className={styles.empty}>
          {text(
            'Compre seu primeiro equipamento na loja ou encontre um em uma vitória. Ele será guardado aqui automaticamente.',
            'Buy your first piece of equipment in the store or find one in a victory. It will be stored here automatically.'
          )}
        </p>
      ) : (
        <div className={styles.grid}>
          {owned.map((item) => (
            <ItemCard
              key={item.id}
              name={item.name}
              rarity={item.rarity}
              kind={EQUIPMENT_SLOTS[item.slot]}
              bonus={equipmentBonusLabel(item, language)}
              description={item.description}
              preview={<EquipmentSprite itemId={item.id} />}
              owned
              worn={equipped[item.slot] === item.id}
              busy={busy}
              locked={locked}
              onEquip={(remove) => onEquip(item.id, remove)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
