import { cva } from 'class-variance-authority';

export const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-caption font-medium transition-colors duration-fast ease-craft',
  {
    variants: {
      variant: {
        default: 'bg-surface-muted text-fg',
        accent: 'bg-accent-soft text-accent-text border border-accent-soft-border',
        success: 'bg-success-soft text-success',
        warning: 'bg-warning-soft text-warning',
        danger: 'bg-danger-soft text-danger',
        outline: 'border border-border bg-surface text-fg-muted',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);
