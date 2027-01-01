'use client';

import { useMemo, useState, type CSSProperties } from 'react';
import { Check, X } from 'lucide-react';
import type { LessonStep } from '@/lib/lessons/types';
import { useLocalizedText } from '@/i18n/useLocalizedText';
import { StepPrompt } from '../StepPrompt';
import styles from '../LessonStep.module.css';

interface MatchingPairsStepProps {
  step: LessonStep;
  matchedPairs: Record<string, string>;
  onUpdateMatches: (matches: Record<string, string>) => void;
  disabled?: boolean;
  /** After checking: highlight right and wrong pairs. */
  answered?: boolean;
}

/** One color per link so both ends of a pair are easy to spot. */
const PAIR_COLORS = ['#60a5fa', '#f472b6', '#facc15', '#a78bfa', '#fb923c', '#2dd4bf'];

function hash(value: string) {
  let h = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    h ^= value.charCodeAt(index);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Deterministic shuffle keyed by the step id: identical on the server and in
 * the browser (no hydration mismatch) and never the same order as the left side.
 */
function stableShuffle(items: string[], seed: string) {
  const ordered = [...items].sort((a, b) => hash(`${seed}:${a}`) - hash(`${seed}:${b}`));
  const same = ordered.every((item, index) => item === items[index]);
  return same && ordered.length > 1 ? [...ordered.slice(1), ordered[0]!] : ordered;
}

export function MatchingPairsStep({
  step,
  matchedPairs,
  onUpdateMatches,
  disabled = false,
  answered = false,
}: MatchingPairsStepProps) {
  const { text } = useLocalizedText();
  const pairs = useMemo(() => step.matchingPairs ?? [], [step.matchingPairs]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);

  const shuffledRights = useMemo(
    () =>
      stableShuffle(
        pairs.map((pair) => pair.right),
        step.id
      ),
    [pairs, step.id]
  );
  const expectedFor = useMemo(() => new Map(pairs.map((pair) => [pair.left, pair.right])), [pairs]);
  // Links keep the order in which they were made, which drives color and number.
  const linkOrder = Object.keys(matchedPairs);
  const colorOf = (left: string) =>
    PAIR_COLORS[Math.max(0, linkOrder.indexOf(left)) % PAIR_COLORS.length]!;

  const link = (left: string, right: string) => {
    onUpdateMatches({ ...matchedPairs, [left]: right });
    setSelectedLeft(null);
    setSelectedRight(null);
  };

  const handleLeftClick = (left: string) => {
    if (disabled) return;
    if (matchedPairs[left]) {
      const next = { ...matchedPairs };
      delete next[left];
      onUpdateMatches(next);
      return;
    }
    if (selectedRight) link(left, selectedRight);
    else setSelectedLeft(left === selectedLeft ? null : left);
  };

  const handleRightClick = (right: string) => {
    if (disabled) return;
    const owner = linkOrder.find((left) => matchedPairs[left] === right);
    if (owner) {
      const next = { ...matchedPairs };
      delete next[owner];
      onUpdateMatches(next);
      return;
    }
    if (selectedLeft) link(selectedLeft, right);
    else setSelectedRight(right === selectedRight ? null : right);
  };

  /** Look of one side of a pair: free, picked, linked or checked. */
  const keyProps = (picked: boolean, owner: string | undefined, right: boolean) => ({
    'aria-pressed': picked,
    'data-result': answered ? (right ? 'right' : 'wrong') : undefined,
    'data-linked': (!answered && owner !== undefined) || undefined,
    style: owner ? ({ '--pair': colorOf(owner) } as CSSProperties) : undefined,
    className: styles.key,
  });
  const mark = (owner: string | undefined, right: boolean) =>
    answered ? (
      right ? (
        <Check aria-hidden="true" />
      ) : (
        <X aria-hidden="true" />
      )
    ) : (
      owner && (
        <span aria-hidden="true" className={styles.pairNumber}>
          {linkOrder.indexOf(owner) + 1}
        </span>
      )
    );

  return (
    <div className={styles.step}>
      <StepPrompt
        title={step.title || text('Combine os pares', 'Match the pairs')}
        instruction={
          step.instruction ||
          text(
            'Toque em um item da esquerda e depois no par dele à direita.',
            'Tap an item on the left and then its match on the right.'
          )
        }
      />
      <div className={styles.pairs}>
        <div>
          {pairs.map((pair) => {
            const chosen = matchedPairs[pair.left];
            const right = answered && chosen === expectedFor.get(pair.left);
            const picked = selectedLeft === pair.left;
            return (
              <div key={pair.id}>
                <button
                  type="button"
                  disabled={disabled}
                  data-mono=""
                  aria-label={
                    chosen
                      ? `${pair.left} ↔ ${chosen}`
                      : `${pair.left}${picked ? text(' (selecionado)', ' (selected)') : ''}`
                  }
                  onClick={() => handleLeftClick(pair.left)}
                  {...keyProps(picked, chosen ? pair.left : undefined, right)}
                >
                  <span>{pair.left}</span>
                  {mark(chosen ? pair.left : undefined, right)}
                </button>
                {answered && chosen && !right && (
                  <p className={styles.fix}>
                    {text('Certo:', 'Correct:')} {expectedFor.get(pair.left)}
                  </p>
                )}
              </div>
            );
          })}
        </div>
        <div>
          {shuffledRights.map((rightText) => {
            const owner = linkOrder.find((left) => matchedPairs[left] === rightText);
            const right = answered && owner !== undefined && expectedFor.get(owner) === rightText;
            return (
              <button
                key={rightText}
                type="button"
                disabled={disabled}
                onClick={() => handleRightClick(rightText)}
                {...keyProps(selectedRight === rightText, owner, right)}
              >
                <span>{rightText}</span>
                {mark(owner, right)}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
