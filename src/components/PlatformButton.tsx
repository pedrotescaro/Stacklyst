import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';
import styles from './PlatformButton.module.css';

type Variant = 'primary' | 'neutral' | 'danger';

/** Links use the same treatment without losing their navigation semantics. */
export function platformButtonClass(variant: Variant = 'primary') {
  return cn(styles.button, styles[variant]);
}

export function PlatformButton({
  variant,
  className,
  type = 'button',
  ...props
}: ComponentProps<'button'> & { variant?: Variant }) {
  return <button type={type} className={cn(platformButtonClass(variant), className)} {...props} />;
}
