'use client';

import type { ComponentProps } from 'react';
import { PlatformDialog } from '@/components/PlatformDialog';

const panelClasses = {
  default: 'space-y-4 p-5',
  confirm: '[--dialog-width:320px] p-8',
  sheet: '[--dialog-width:400px] px-6 pt-6 pb-4',
  report: '[--dialog-width:456px] flex flex-col',
};

export function PostActionDialog({
  variant = 'default',
  ...props
}: Omit<ComponentProps<typeof PlatformDialog>, 'className' | 'longForm'> & {
  variant?: keyof typeof panelClasses;
}) {
  return (
    <PlatformDialog {...props} longForm={variant === 'report'} className={panelClasses[variant]} />
  );
}
