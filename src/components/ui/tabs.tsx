import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '@/lib/utils';

export const Tabs = TabsPrimitive.Root;

export const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      'inline-flex flex-wrap items-center gap-1 rounded-2xl border border-border bg-bg-subtle/90 p-1 text-fg-muted backdrop-blur-sm sm:rounded-full',
      className,
    )}
    {...props}
  />
));
TabsList.displayName = TabsPrimitive.List.displayName;

export const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      'inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full px-4 py-2 text-small font-medium sm:min-h-0',
      'transition-all duration-fast ease-craft active:scale-[0.98]',
      'hover:text-fg focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40',
      'disabled:pointer-events-none disabled:opacity-50',
      'data-[state=active]:bg-ink-950 data-[state=active]:text-white data-[state=active]:shadow-sm dark:data-[state=active]:bg-ink-50 dark:data-[state=active]:text-ink-950',
      className,
    )}
    {...props}
  />
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

export const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      'mt-4 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40',
      className,
    )}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;
