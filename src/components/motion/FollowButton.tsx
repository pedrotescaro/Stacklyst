'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { platformButtonClass } from '@/components/PlatformButton';
import { cn } from '@/lib/cn';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useLocalizedText } from '@/i18n/useLocalizedText';

interface FollowButtonProps {
  isFollowing: boolean;
  onToggle: () => Promise<void> | void;
  size?: 'sm' | 'md';
  className?: string;
  appearance?: 'default' | 'profile' | 'explore';
}

export function FollowButton({
  isFollowing,
  onToggle,
  size = 'md',
  className,
  appearance = 'default',
}: FollowButtonProps) {
  const { text } = useLocalizedText();
  const reduced = useReducedMotion();
  const [optimistic, setOptimistic] = useState(isFollowing);
  const [hovered, setHovered] = useState(false);
  const [loading, setLoading] = useState(false);

  const following = optimistic;

  const handleClick = async () => {
    if (loading) return;
    setLoading(true);
    const prev = optimistic;
    setOptimistic(!prev);
    try {
      await onToggle();
    } catch {
      setOptimistic(prev);
    } finally {
      setLoading(false);
    }
  };

  const label = following
    ? hovered && appearance !== 'profile'
      ? text('Deixar de seguir', 'Unfollow')
      : text('Seguindo', 'Following')
    : text('Seguir', 'Follow');

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      disabled={loading}
      data-following={following}
      className={cn(
        appearance === 'explore'
          ? platformButtonClass(following ? 'neutral' : 'primary')
          : cn(
              'dd-focus-ring dd-touch font-bold rounded-full cursor-pointer',
              size === 'sm' ? 'text-[13px] px-3 py-1' : 'text-sm px-4 py-1.5',
              appearance === 'profile' || following
                ? 'border border-dd-border bg-dd-bg text-dd-text hover:bg-dd-surface'
                : 'bg-dd-text text-dd-bg'
            ),
        loading && 'opacity-70 cursor-wait',
        className
      )}
      whileTap={reduced || appearance === 'explore' ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="inline-flex items-center gap-1">
        {following && !hovered && appearance !== 'profile' && (
          <motion.span
            initial={reduced ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.15 }}
          >
            <Check className="w-3 h-3" />
          </motion.span>
        )}
        {label}
      </span>
    </motion.button>
  );
}
