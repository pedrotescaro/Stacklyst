'use client';

import { useEffect, useRef, useState } from 'react';
import { PlatformDialog } from '@/components/PlatformDialog';
import { ArrowLeft, Check, ChevronRight, X } from 'lucide-react';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { chatAudience, type ChatPrivacy, type ChatPrivacyChange } from '@/lib/chat-privacy';

type AudienceSetting = 'messages' | 'groups';

export function ChatPrivacyDialog({ onClose }: { onClose: () => void }) {
  const { text } = useLocalizedText();
  const selectedOption = useRef<HTMLButtonElement>(null);
  const audienceButtons = useRef<Partial<Record<AudienceSetting, HTMLButtonElement | null>>>({});
  const [settings, setSettings] = useState<ChatPrivacy | null>(null);
  const [editing, setEditing] = useState<AudienceSetting | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const titles = {
    messages: text('Quem pode me enviar mensagens', 'Who can message me'),
    groups: text('Quem pode me adicionar em grupos', 'Who can add me to groups'),
  };
  const labels = {
    everyone: text('Todo mundo', 'Everyone'),
    following: text('Apenas quem eu sigo', 'Only people I follow'),
    mutual: text('Seguidores mútuos', 'Mutual followers'),
    nobody: text('Ninguém', 'Nobody'),
  };
  useEffect(() => {
    const controller = new AbortController();
    setError('');
    void fetch('/api/messages/settings', { cache: 'no-store', signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (!controller.signal.aborted) setSettings(data);
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setError(text('Não foi possível carregar as opções.', 'Could not load settings.'));
      });
    return () => controller.abort();
  }, [retry, text]);
  useEffect(() => {
    if (editing) selectedOption.current?.focus();
  }, [editing]);

  function back() {
    if (saving) return;
    if (!editing) return onClose();
    setEditing(null);
    setError('');
    requestAnimationFrame(() => audienceButtons.current[editing]?.focus());
  }
  async function save(change: ChatPrivacyChange) {
    if (saving || !settings) return;
    setSaving(true);
    setError('');
    try {
      const response = await fetch('/api/messages/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(change),
      });
      if (!response.ok) throw new Error();
      setSettings({ ...settings, [change.setting]: change.value });
      if (editing) back();
    } catch {
      setError(text('Não foi possível salvar. Tente novamente.', 'Could not save. Try again.'));
    } finally {
      setSaving(false);
    }
  }

  return (
    <PlatformDialog
      titleId="chat-privacy-title"
      busy={saving}
      onClose={onClose}
      longForm={!editing}
    >
      <div
        className="p-5 [&_button]:cursor-pointer motion-safe:[&_button]:transition-transform motion-safe:[&_button]:duration-[140ms] motion-safe:[&_button]:ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:[&_button:active]:scale-[0.97]"
        onKeyDown={(event) => {
          if (editing && event.key === 'Escape') {
            event.preventDefault();
            back();
          }
        }}
      >
        <header className="mb-4 flex items-center gap-2">
          {editing && (
            <button
              type="button"
              onClick={back}
              disabled={saving}
              aria-label={text('Voltar', 'Back')}
              className="size-11 grid place-items-center shrink-0 rounded-full hover:bg-dd-surface"
            >
              <ArrowLeft size={18} />
            </button>
          )}
          <h2 id="chat-privacy-title" className="flex-1 text-[22px] leading-tight">
            {editing ? titles[editing] : text('Conversas', 'Conversations')}
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label={text('Fechar', 'Close')}
            data-dialog-initial-focus
            className="size-11 grid place-items-center shrink-0 rounded-full text-dd-muted hover:bg-dd-surface"
          >
            <X size={18} />
          </button>
        </header>
        {settings &&
          (editing ? (
            <div
              role="group"
              aria-labelledby="chat-privacy-title"
              className="divide-y divide-dd-border"
            >
              {chatAudience.options.map((value) => {
                const selected = settings[editing] === value;
                return (
                  <button
                    key={value}
                    type="button"
                    ref={selected ? selectedOption : undefined}
                    aria-pressed={selected}
                    disabled={saving}
                    onClick={() => (selected ? back() : void save({ setting: editing, value }))}
                    className="flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl px-3 text-left text-[16px] font-semibold hover:bg-dd-surface dark:hover:bg-dd-bg"
                  >
                    {labels[value]}
                    {selected && <Check size={20} className="text-dd-accent" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-2">
              <button
                type="button"
                role="switch"
                aria-checked={settings.showOnline}
                aria-labelledby="chat-online-title"
                aria-describedby="chat-online-description"
                disabled={saving}
                onClick={() => void save({ setting: 'showOnline', value: !settings.showOnline })}
                className="flex w-full items-center justify-between gap-4 rounded-2xl py-4 px-2 text-left hover:bg-dd-surface dark:hover:bg-dd-bg"
              >
                <span>
                  <strong id="chat-online-title" className="block text-[16px]">
                    {text('Exibir quando estou online', 'Show when I’m online')}
                  </strong>
                  <span
                    id="chat-online-description"
                    className="mt-1 block text-[15px] leading-relaxed text-dd-muted"
                  >
                    {text(
                      'Mostre seu status de conexão nas conversas privadas.',
                      'Show your online status in private conversations.'
                    )}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`flex h-6 w-11 shrink-0 items-center rounded-full px-0.5 ${settings.showOnline ? 'bg-dd-accent' : 'justify-start bg-dd-muted'}`}
                >
                  <span
                    className={`size-5 rounded-full bg-white motion-safe:transition-transform motion-safe:duration-[180ms] motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)] ${settings.showOnline ? 'translate-x-5' : ''}`}
                  />
                </span>
              </button>
              {(['messages', 'groups'] as const).map((setting) => (
                <button
                  type="button"
                  key={setting}
                  ref={(el) => {
                    audienceButtons.current[setting] = el;
                  }}
                  disabled={saving}
                  onClick={() => {
                    setError('');
                    setEditing(setting);
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-2xl py-4 px-2 text-left hover:bg-dd-surface dark:hover:bg-dd-bg"
                >
                  <span>
                    <strong className="block text-[16px]">{titles[setting]}</strong>
                    {setting === 'messages' && (
                      <span className="mt-1 block text-[15px] leading-relaxed text-dd-muted">
                        {text(
                          'Controle quem pode iniciar uma conversa com você.',
                          'Choose who can start a conversation with you.'
                        )}
                      </span>
                    )}
                    <span className="mt-1 block text-[15px] text-dd-muted">
                      {labels[settings[setting]]}
                    </span>
                  </span>
                  <ChevronRight size={18} className="shrink-0 text-dd-muted" />
                </button>
              ))}
            </div>
          ))}
        {!settings && !error && (
          <p role="status" className="text-[16px] text-dd-muted">
            {text('Carregando opções…', 'Loading settings…')}
          </p>
        )}
        {error && (
          <p role="alert" className="mt-3 text-[16px] text-dd-text">
            {error}{' '}
            {!settings && (
              <button
                type="button"
                onClick={() => setRetry((n) => n + 1)}
                className="min-h-11 underline"
              >
                {text('Tentar novamente', 'Try again')}
              </button>
            )}
          </p>
        )}
      </div>
    </PlatformDialog>
  );
}
