import { useLocalizedText } from '../../i18n/useLocalizedText';
import { translateMundinho } from '../../lib/mundinho/i18n';
import type { AdventureState } from '../../lib/mundinho/types';
import { CoinPackArt, type CoinPackId } from './CoinPackArt';
import { Coin } from './PixelArt';
import styles from './Store.module.css';

function formatDate(iso: string, locale: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString(locale, {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/** Coin balance and every coin that came in or went out. */
export function Wallet({
  data,
  onOpen,
}: {
  data: AdventureState | null;
  onOpen: (view: 'store' | 'recharge') => void;
}) {
  const { text, language, locale } = useLocalizedText();
  return (
    <div className={styles.store}>
      <div className={styles.stage}>
        <div className={styles.stageText}>
          <p>{text('Saldo atual', 'Current balance')}</p>
          <strong className={styles.balance}>
            <Coin />
            {(data?.coins ?? 0).toLocaleString(locale)}
          </strong>
          <div className={styles.stageActions}>
            <button type="button" onClick={() => onOpen('store')}>
              {text('Ir para a loja', 'Go to the store')}
            </button>
            <button
              type="button"
              data-quiet=""
              aria-label={text('Abrir tela de recarga', 'Open top-up screen')}
              onClick={() => onOpen('recharge')}
            >
              {text('Recarga', 'Top up')}
            </button>
          </div>
        </div>
        <div className={styles.pack} aria-hidden="true">
          <CoinPackArt pack="tesouro" />
        </div>
      </div>

      <section className={styles.section}>
        <h2>{text('Extrato', 'History')}</h2>
        {data && data.transactions.length === 0 ? (
          <p className={styles.empty}>
            {text(
              'Nada por aqui ainda. Faça o check-in diário ou conclua lições para ganhar suas primeiras moedas.',
              'Nothing here yet. Check in daily or complete lessons to earn your first coins.'
            )}
          </p>
        ) : (
          <ul className={styles.ledger}>
            {(data?.transactions ?? []).map((entry) => (
              <li key={entry.id}>
                <span>
                  <b>{translateMundinho(entry.label, language)}</b>
                  <small>{formatDate(entry.createdAt, locale)}</small>
                </span>
                <strong data-in={entry.amount >= 0 || undefined}>
                  {entry.amount > 0 ? `+${entry.amount}` : String(entry.amount).replace('-', '−')}
                </strong>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

const PACKS: {
  id: CoinPackId;
  name: [string, string];
  amount: number;
  bonus: number;
  price: string;
}[] = [
  { id: 'punhado', name: ['Punhado', 'Handful'], amount: 100, bonus: 50, price: 'R$ 2,90' },
  { id: 'bolsa', name: ['Bolsa', 'Pouch'], amount: 300, bonus: 150, price: 'R$ 5,90' },
  { id: 'bau', name: ['Baú', 'Chest'], amount: 900, bonus: 450, price: 'R$ 12,90' },
  { id: 'cofre', name: ['Cofre', 'Vault'], amount: 2000, bonus: 1000, price: 'R$ 24,90' },
  { id: 'tesouro', name: ['Tesouro', 'Treasure'], amount: 4500, bonus: 2250, price: 'R$ 49,90' },
  { id: 'montanha', name: ['Montanha', 'Mountain'], amount: 10000, bonus: 5000, price: 'R$ 99,90' },
];

/** Coin packs. Demonstration only: nothing here charges anyone. */
export function TopUp({ onPick }: { onPick: (message: string) => void }) {
  const { text, locale } = useLocalizedText();
  return (
    <div className={styles.store}>
      <p className={styles.soon}>
        <strong>{text('Em breve:', 'Coming soon:')}</strong>{' '}
        {text(
          'Pacotes demonstrativos. Pagamentos e cobranças estão desativados no momento.',
          'Demo packages. Payments and charges are currently disabled.'
        )}
      </p>
      <div className={styles.grid}>
        {PACKS.map((pack) => {
          const name = text(...pack.name);
          return (
            <article key={pack.id} className={styles.item} data-pack="">
              <div className={styles.preview}>
                <CoinPackArt pack={pack.id} />
              </div>
              <h3>{name}</h3>
              <strong className={styles.amount}>
                <Coin />
                {pack.amount.toLocaleString(locale)}
              </strong>
              <p className={styles.kind}>
                {text(
                  `+${pack.bonus.toLocaleString(locale)} para apoiadores`,
                  `+${pack.bonus.toLocaleString(locale)} for supporters`
                )}
              </p>
              <div className={styles.actions}>
                <button
                  type="button"
                  className={styles.key}
                  data-tone="quiet"
                  onClick={() =>
                    onPick(
                      text(
                        `O pacote "${name}" estará disponível para aquisição em breve!`,
                        `The "${name}" package will be available for purchase soon!`
                      )
                    )
                  }
                >
                  {pack.price}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
