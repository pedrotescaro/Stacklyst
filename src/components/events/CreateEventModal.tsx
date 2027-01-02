'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { CircleAlert, X } from 'lucide-react';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { PlatformButton } from '@/components/PlatformButton';
import { useEventDialog } from './useEventDialog';
import styles from './event-dialog.module.css';
import { getEventTypeLabel, type EventType } from '@/lib/event-display';

interface CreateEventModalProps {
  open: boolean;
  onClose: () => void;
  onCreated: (event: any) => void;
}

export function CreateEventModal({ open, onClose, onCreated }: CreateEventModalProps) {
  const { isEnglish, text } = useLocalizedText();

  const now = new Date();
  const localInputDate = (date: Date) =>
    new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  const defaultStart = localInputDate(new Date(now.getTime() + 24 * 60 * 60 * 1000));
  const defaultEnd = localInputDate(new Date(now.getTime() + 48 * 60 * 60 * 1000));

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<EventType>('HACKATHON');
  const [startDate, setStartDate] = useState(defaultStart);
  const [endDate, setEndDate] = useState(defaultEnd);
  const [minLevel, setMinLevel] = useState(1);
  const [maxParticipants, setMaxParticipants] = useState<string>('');
  const [xpReward, setXpReward] = useState(300);
  const [bannerUrl, setBannerUrl] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const dialogRef = useEventDialog(open, onClose, submitting);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (title.trim().length < 3) {
      setError(
        text('O título deve ter pelo menos 3 caracteres.', 'Title must be at least 3 characters.')
      );
      return;
    }

    if (description.trim().length < 10) {
      setError(
        text(
          'A descrição deve ter pelo menos 10 caracteres.',
          'Description must be at least 10 characters.'
        )
      );
      return;
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      setError(text('Datas de início ou fim inválidas.', 'Invalid start or end dates.'));
      return;
    }

    if (end <= start) {
      setError(
        text(
          'A data de término deve ser posterior à data de início.',
          'End date must be after start date.'
        )
      );
      return;
    }

    setSubmitting(true);

    try {
      const payload = {
        title: title.trim(),
        description: description.trim(),
        type,
        start_date: start.toISOString(),
        end_date: end.toISOString(),
        min_level: Math.max(1, Number(minLevel) || 1),
        max_participants: maxParticipants ? Math.max(1, parseInt(maxParticipants, 10)) : undefined,
        xp_reward: Math.max(0, Number(xpReward) || 0),
        banner_url: bannerUrl.trim() || undefined,
      };

      const res = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || 'Não foi possível criar o evento. Revise os campos e tente novamente.'
        );
      }

      onCreated(data.event);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Falha ao conectar com o servidor.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.viewport}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.16 }}
        >
          <div
            className={styles.scrim}
            onClick={() => {
              if (!submitting) onClose();
            }}
          />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-event-title"
            tabIndex={-1}
            className={styles.dialog}
            initial={reduceMotion ? false : { y: 24 }}
            animate={{ y: 0 }}
            exit={reduceMotion ? undefined : { y: 24 }}
            transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.topbar}>
              <h2 id="create-event-title">{text('Criar Novo Evento', 'Create New Event')}</h2>
              <button
                type="button"
                onClick={onClose}
                disabled={submitting}
                aria-label={text('Fechar criação de evento', 'Close event creation')}
                className={styles.close}
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.scroll}>
                {error && (
                  <p role="alert" className={styles.feedback} data-error="true">
                    <CircleAlert size={20} aria-hidden="true" />
                    {error}
                  </p>
                )}
                <div className={styles.field}>
                  <label htmlFor="create-event-field-1">
                    {text('Título do Evento *', 'Event Title *')}
                  </label>
                  <input
                    id="create-event-field-1"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={text(
                      'Ex: Hackathon de Inteligência Artificial 2026',
                      'Ex: AI Hackathon 2026'
                    )}
                  />
                </div>
                <div className={styles.pair}>
                  <div className={styles.field}>
                    <label htmlFor="create-event-field-2">
                      {text('Tipo de Evento', 'Event Type')}
                    </label>
                    <select
                      id="create-event-field-2"
                      value={type}
                      onChange={(e) => setType(e.target.value as EventType)}
                    >
                      {(['HACKATHON', 'CHAMPIONSHIP', 'WORKSHOP', 'CHALLENGE'] as const).map(
                        (value) => (
                          <option key={value} value={value}>
                            {getEventTypeLabel(value, isEnglish)}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="create-event-field-3">
                      {text('Recompensa (XP)', 'Reward (XP)')}
                    </label>
                    <input
                      id="create-event-field-3"
                      type="number"
                      min="0"
                      step="50"
                      value={xpReward}
                      onChange={(e) => setXpReward(Number(e.target.value))}
                    />
                  </div>
                </div>
                <div className={styles.field}>
                  <label htmlFor="create-event-field-4">
                    {text('Descrição e Regras *', 'Description & Rules *')}
                  </label>
                  <textarea
                    id="create-event-field-4"
                    rows={4}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={text(
                      'Objetivo, como participar e como será avaliado.',
                      'Goal, how to take part and how it is graded.'
                    )}
                  />
                </div>
                <div className={`${styles.pair} ${styles.dates}`}>
                  <div className={styles.field}>
                    <label htmlFor="create-event-field-5">{text('Início *', 'Start *')}</label>
                    <input
                      id="create-event-field-5"
                      type="datetime-local"
                      required
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="create-event-field-6">{text('Término *', 'End *')}</label>
                    <input
                      id="create-event-field-6"
                      type="datetime-local"
                      required
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                    />
                  </div>
                </div>
                <p className={styles.hint}>
                  {text(
                    'Use o horário do seu dispositivo. A lista de eventos mostra o horário de Brasília (UTC−3).',
                    'Use your device time zone. The event list shows Brasília time (UTC−3).'
                  )}
                </p>
                <div className={styles.pair}>
                  <div className={styles.field}>
                    <label htmlFor="create-event-field-7">
                      {text('Nível mínimo', 'Minimum level')}
                    </label>
                    <input
                      id="create-event-field-7"
                      type="number"
                      min="1"
                      max="1000"
                      value={minLevel}
                      onChange={(e) => setMinLevel(Math.max(1, Number(e.target.value)))}
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="create-event-field-8">
                      {text('Limite de vagas (opcional)', 'Spots (optional)')}
                    </label>
                    <input
                      id="create-event-field-8"
                      type="number"
                      min="1"
                      placeholder={text('Sem limite', 'No limit')}
                      value={maxParticipants}
                      onChange={(e) => setMaxParticipants(e.target.value)}
                    />
                  </div>
                </div>
                <div className={styles.field}>
                  <label htmlFor="create-event-field-9">
                    {text(
                      'Endereço da imagem de capa (opcional)',
                      'Cover image address (optional)'
                    )}
                  </label>
                  <input
                    id="create-event-field-9"
                    type="url"
                    value={bannerUrl}
                    onChange={(e) => setBannerUrl(e.target.value)}
                    placeholder="https://"
                  />
                </div>
              </div>
              <div className={styles.footer}>
                <PlatformButton variant="neutral" onClick={onClose} disabled={submitting}>
                  {text('Cancelar', 'Cancel')}
                </PlatformButton>
                <PlatformButton type="submit" disabled={submitting}>
                  {submitting
                    ? text('Criando...', 'Creating...')
                    : text('Publicar Evento', 'Publish Event')}
                </PlatformButton>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
