'use client';

import type { ReactNode } from 'react';
import { HomeNav } from '@/components/home/Chrome';
import home from '@/components/home/Home.module.css';
import AuthHero, { type AuthHeroProps } from './AuthHero';
import styles from './Auth.module.css';

interface AuthShellProps extends AuthHeroProps {
  page: 'login' | 'register';
  /** Left out while the page only shows its own loading message. */
  title?: string;
  description?: string;
  children: ReactNode;
}

/** Frame of every account page: the site header, the form on black and the robot on blue. */
export function AuthShell({ page, title, description, children, ...hero }: AuthShellProps) {
  return (
    <div className={`${home.page} ${styles.page}`}>
      <HomeNav page={page} />
      <main className={styles.side}>
        <div className={styles.form}>
          {title && <h1 className={styles.title}>{title}</h1>}
          {description && <p className={styles.description}>{description}</p>}
          {children}
        </div>
      </main>
      <AuthHero {...hero} />
    </div>
  );
}
