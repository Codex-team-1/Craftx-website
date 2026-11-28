import * as React from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface CheckboxProps
  extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> {
  error?: boolean;
}

export const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ className, error = false, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    aria-invalid={error || undefined}
    className={cn(
      'peer h-5 w-5 shrink-0 rounded-[6px] border bg-surface transition-colors duration-fast ease-craft',
      'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40 focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
      'disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-60',
      'data-[state=checked]:border-accent data-[state=checked]:bg-accent data-[state=checked]:text-white',
      error ? 'border-danger' : 'border-border hover:border-ink-400',
      className,
    )}
    {...props}
  >
    <CheckboxPrimitive.Indicator className="flex items-center justify-center text-current">
      <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
));

Checkbox.displayName = CheckboxPrimitive.Root.displayName;
