'use client';

import { ArrowLeft, Check } from 'lucide-react';
import { Wardrobe, type WardrobeCategory } from '@/components/mundinho/Wardrobe';
import type { Avatar } from '@/lib/mundinho/types';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { Cascade, CascadeItem } from '../../demo-motion';
import '@/components/mundinho/mundinho.css';

const noop = () => {};

export interface MundinhoAvatarEditorProps {
  draft: Avatar;
  category: WardrobeCategory;
  username: string;
  saved?: boolean;
  savePressed?: boolean;
}

/** The wardrobe of /trails, drawn by the same component as the real page. */
export function MundinhoAvatarEditor({
  draft,
  category,
  username,
  saved = false,
  savePressed = false,
}: MundinhoAvatarEditorProps) {
  const { text } = useLocalizedText();
  return (
    <Cascade className="adventure adventure-avatar">
      <CascadeItem as="header" className="ad-page-heading">
        <button
          type="button"
          tabIndex={-1}
          className="ad-back-button"
          aria-label={text('Voltar para a tela inicial', 'Back to the home screen')}
        >
          <ArrowLeft size={22} />
        </button>
        <div className="ad-heading-text">
          <h1>{text('Armário', 'Wardrobe')}</h1>
        </div>
        <button type="button" className="ad-save-pill" data-pressed={savePressed} tabIndex={-1}>
          {text('Salvar', 'Save')}
        </button>
      </CascadeItem>

      {saved && (
        <div className="ad-notice" role="status">
          <Check size={18} />
          <span>
            {text(
              'Avatar salvo! Visual atualizado no mundo e nas batalhas.',
              'Avatar saved! Look updated in the world and in battles.'
            )}
          </span>
        </div>
      )}

      <Wardrobe
        draft={draft}
        category={category}
        inventory={[]}
        name={username}
        saved={saved}
        onDraft={noop}
        onCategory={noop}
        onLocked={noop}
      />
    </Cascade>
  );
}
