import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface DuotoneIconBadgeProps {
  children: ReactNode;
  className?: string;
  tone?: 'accent' | 'dark' | 'neutral';
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES = {
  sm: 'h-9 w-9 rounded-[10px]',
  md: 'h-11 w-11 rounded-control',
  lg: 'h-12 w-12 rounded-[14px]',
} as const;

const TONE_CLASSES = {
  accent:
    'border-accent-soft-border bg-gradient-to-br from-accent-soft via-accent-soft to-brand-100/70 text-accent-text shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:to-brand-800/30 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]',
  dark:
    'border-ink-600/60 bg-gradient-to-br from-ink-800 to-ink-950 text-brand-xblue shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]',
  neutral:
    'border-border bg-gradient-to-br from-surface to-bg-subtle text-fg',
} as const;

/**
 * Elevated glass/gradient container for animated duotone icons.
 */
export function DuotoneIconBadge({
  children,
  className,
  tone = 'accent',
  size = 'md',
}: DuotoneIconBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center border transition-all duration-base ease-craft',
        'group-hover:scale-105 group-hover:border-brand-xblue/50 group-hover:shadow-glow-xblue',
        SIZE_CLASSES[size],
        TONE_CLASSES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
