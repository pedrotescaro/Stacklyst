import { Bot } from '@/components/home/Bot';
import styles from './EnadeOpening.module.css';

/** Full screen shown while an attempt opens. `EnadeCurtain` lifts the same picture. */
export function EnadeOpening() {
  return (
    <main className={styles.opening}>
      <div className={styles.bot}>
        <Bot mood="effort" />
      </div>
      <p role="status">Preparando seu simulado</p>
    </main>
  );
}

/** The opening screen going up like a sheet and uncovering the attempt. */
export function EnadeCurtain({ onDone }: { onDone: () => void }) {
  return (
    <div
      className={`${styles.opening} ${styles.curtain}`}
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) onDone();
      }}
    >
      <div className={styles.bot}>
        <Bot mood="happy" />
      </div>
      <p>Preparando seu simulado</p>
    </div>
  );
}
