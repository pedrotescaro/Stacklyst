'use client';

import { BrandLogo } from '@/components/BrandLogo';
import { useLocalizedText } from '@/i18n/useLocalizedText';

export default function BookmarksLoading() {
  const { text } = useLocalizedText();
  return (
    <main className="grid min-h-dvh place-items-center bg-dd-bg text-dd-accent" role="status">
      <BrandLogo label={text('Carregando itens salvos', 'Loading bookmarks')} />
    </main>
  );
}
