'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { CircleAlert, CircleCheck, X } from 'lucide-react';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import styles from './PageToast.module.css';

export interface PageNotice {
  message: string;
  type: 'success' | 'error';
}

/** One notice at a time. Good news leaves by itself; an error stays until it is closed. */
export function usePageNotice() {
  const [notice, setNotice] = useState<PageNotice | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clear = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    setNotice(null);
  }, []);
  const notify = useCallback((message: string, type: PageNotice['type'] = 'success') => {
    if (timer.current) clearTimeout(timer.current);
    setNotice({ message, type });
    if (type === 'success') timer.current = setTimeout(() => setNotice(null), 5000);
  }, []);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );
  return { notice, notify, clear };
}

export function PageToast({ notice, onClose }: { notice: PageNotice | null; onClose: () => void }) {
  const { text } = useLocalizedText();
  if (!notice) return null;
  const Icon = notice.type === 'success' ? CircleCheck : CircleAlert;
  return (
    <div
      className={styles.toast}
      data-type={notice.type}
      role={notice.type === 'error' ? 'alert' : 'status'}
    >
      <Icon size={22} aria-hidden="true" />
      <p>{notice.message}</p>
      <button
        type="button"
        aria-label={text('Fechar aviso', 'Close notification')}
        onClick={onClose}
      >
        <X size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
