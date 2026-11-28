import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', error = false, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        aria-invalid={error || undefined}
        className={cn(
          'flex h-11 w-full rounded-control border bg-bg-subtle px-4 py-2.5 text-body text-fg',
          'placeholder:text-fg-subtle transition-colors duration-fast ease-craft',
          'hover:border-ink-400/70',
          'focus-visible:outline-none focus-visible:bg-surface focus-visible:ring-[3px] focus-visible:ring-xblue/40 focus-visible:ring-offset-0',
          'disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-fg-subtle disabled:opacity-70',
          error
            ? 'border-danger bg-surface focus-visible:border-danger focus-visible:ring-danger/25'
            : 'border-border focus-visible:border-xblue',
          className,
        )}
        {...props}
      />
    );
  },
);

Input.displayName = 'Input';
