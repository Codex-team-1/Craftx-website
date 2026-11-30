import * as React from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Accordion = AccordionPrimitive.Root;

export interface AccordionItemProps
  extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item> {
  variant?: 'card' | 'flush';
}

export const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  AccordionItemProps
>(({ className, variant = 'card', ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn(
      'transition-all duration-base ease-craft',
      variant === 'card'
        ? 'cx-cut-card border border-border bg-surface/95 hover:border-brand-xblue/35 data-[state=open]:border-brand-xblue/50 data-[state=open]:shadow-raised'
        : 'rounded-control border-b border-border/70 last:border-b-0 data-[state=open]:bg-bg-subtle/60',
      className,
    )}
    {...props}
  />
));
AccordionItem.displayName = 'AccordionItem';

export const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        'group flex min-h-[52px] flex-1 items-center justify-between gap-4 rounded-control px-5 py-4 text-start font-heading text-body font-bold text-fg',
        'transition-colors duration-fast ease-craft hover:text-accent-text active:bg-bg-subtle/60',
        'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40 focus-visible:ring-inset',
        className,
      )}
      {...props}
    >
      <span className="flex-1">{children}</span>
      <span
        aria-hidden="true"
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-bg-subtle text-fg-muted transition-all duration-base ease-craft group-hover:border-brand-xblue/40 group-hover:text-accent-text group-data-[state=open]:rotate-180 group-data-[state=open]:border-accent-soft-border group-data-[state=open]:bg-accent-soft group-data-[state=open]:text-accent-text"
      >
        <ChevronDown className="h-4 w-4" />
      </span>
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

export const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden text-body text-fg-muted data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    {...props}
  >
    <div className={cn('px-5 pb-5 pt-0 leading-relaxed', className)}>{children}</div>
  </AccordionPrimitive.Content>
));
AccordionContent.displayName = AccordionPrimitive.Content.displayName;
