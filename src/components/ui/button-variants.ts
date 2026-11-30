import { cva } from 'class-variance-authority';

export const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-control',
    'font-sans text-small font-medium transition-all duration-fast ease-craft',
    'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40 focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
    'active:scale-[0.98] disabled:pointer-events-none disabled:bg-surface-muted disabled:text-fg-subtle disabled:border-transparent disabled:shadow-none',
  ].join(' '),
  {
    variants: {
      variant: {
        primary:
          'cx-btn-shimmer bg-gradient-to-b from-brand-xblue to-brand-600 text-accent-fg shadow-[0_6px_20px_-4px_rgba(42,79,214,0.45),inset_0_1px_0_rgba(255,255,255,0.22)] hover:from-brand-600 hover:to-brand-800 hover:shadow-[0_10px_28px_-4px_rgba(63,107,250,0.55)]',
        dark:
          'cx-btn-shimmer bg-ink-950 text-white shadow-[0_6px_20px_-6px_rgba(15,23,41,0.4),inset_0_1px_0_rgba(255,255,255,0.12)] hover:bg-ink-800 dark:bg-ink-50 dark:text-ink-950 dark:hover:bg-ink-200',
        outline:
          'border border-border bg-surface/90 text-fg backdrop-blur-sm hover:bg-bg-subtle hover:border-brand-xblue/45 hover:shadow-sm',
        ghost: 'bg-transparent text-accent-text hover:bg-accent-soft/80',
        link: 'bg-transparent text-accent-text underline-offset-4 hover:underline px-0 py-0 h-auto',
      },
      size: {
        sm: 'min-h-[44px] px-4 text-small sm:h-9 sm:min-h-0',
        md: 'h-11 px-5 text-small',
        lg: 'h-12 px-6 text-body font-medium',
        icon: 'h-11 w-11 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);
