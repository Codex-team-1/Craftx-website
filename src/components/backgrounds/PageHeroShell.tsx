import type { ReactNode } from 'react';
import { AuroraBeamsBackground } from '@/components/backgrounds/AuroraBeamsBackground';
import { InteractiveGridBackground } from '@/components/backgrounds/InteractiveGridBackground';
import { cn } from '@/lib/utils';

export interface PageHeroShellProps {
  children: ReactNode;
  className?: string;
  gridVariant?: 'grid' | 'dots' | 'blueprint';
}

/**
 * Unified atmospheric hero wrapper for inner pages, combining an interactive
 * architectural grid, subtle Electric X-Blue beams, and a metallic hairline bottom divider.
 */
export function PageHeroShell({
  children,
  className,
  gridVariant = 'blueprint',
}: PageHeroShellProps) {
  return (
    <section
      className={cn(
        'relative overflow-hidden border-b border-border bg-bg-subtle/70 py-12 sm:py-16 lg:py-24',
        className,
      )}
    >
      <AuroraBeamsBackground intensity="subtle" />
      <InteractiveGridBackground variant={gridVariant} />
      <div className="cx-container relative z-10">{children}</div>
      <div
        aria-hidden="true"
        className="cx-hairline-divider pointer-events-none absolute inset-x-0 bottom-0 h-px"
      />
    </section>
  );
}
