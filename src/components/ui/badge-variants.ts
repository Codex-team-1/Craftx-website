import { cva } from 'class-variance-authority';

export const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-caption font-medium transition-all duration-fast ease-craft',
  {
    variants: {
      variant: {
        default: 'border border-border/60 bg-surface-muted/80 text-fg',
        accent:
          'border border-accent-soft-border bg-accent-soft/90 text-accent-text shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]',
        success: 'border border-success/20 bg-success-soft text-success',
        warning: 'border border-warning/20 bg-warning-soft text-warning',
        danger: 'border border-danger/20 bg-danger-soft text-danger',
        outline: 'border border-border bg-surface/80 text-fg-muted backdrop-blur-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);
