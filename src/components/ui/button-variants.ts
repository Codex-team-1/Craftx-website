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
        primary: 'bg-accent text-accent-fg hover:bg-accent-hover',
        dark: 'bg-ink-950 text-white hover:bg-ink-800 dark:bg-ink-50 dark:text-ink-950 dark:hover:bg-ink-200',
        outline:
          'border border-border bg-surface text-fg hover:bg-bg-subtle hover:border-ink-400/60',
        ghost: 'bg-transparent text-accent-text hover:bg-accent-soft',
        link: 'bg-transparent text-accent-text underline-offset-4 hover:underline px-0 py-0 h-auto',
      },
      size: {
        sm: 'h-9 px-4 text-small',
        md: 'h-11 px-5 text-small',
        lg: 'h-12 px-6 text-body font-medium',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);
