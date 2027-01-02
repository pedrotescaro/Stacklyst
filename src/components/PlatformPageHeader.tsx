import type { ReactNode } from 'react';
import { PlatformBackLink } from '@/components/PlatformBackLink';
import styles from './PlatformPageShell.module.css';

export function PlatformPageHeader({
  title,
  description,
  actions,
  back,
  count,
  children,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  back?: ReactNode;
  count?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.toolbar}>
          {back ?? <PlatformBackLink className={styles.back} />}
          <div className={styles.title}>
            <h1>{title}</h1>
            {count}
          </div>
          {actions && <div className={styles.actions}>{actions}</div>}
        </div>
        {children}
      </header>
      {description && <p className={styles.description}>{description}</p>}
    </>
  );
}
