import { useState, type ReactNode } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface BeforeAfterShowcaseProps {
  beforeLabel: string;
  afterLabel: string;
  beforeNode: ReactNode;
  afterNode: ReactNode;
  className?: string;
}

/**
 * Interactive draggable split comparison widget inspired by Motion Primitives ImageComparison.
 * Lets visitors drag between standard/wireframe and CraftX-engineered interfaces.
 */
export function BeforeAfterShowcase({
  beforeLabel,
  afterLabel,
  beforeNode,
  afterNode,
  className,
}: BeforeAfterShowcaseProps) {
  const [position, setPosition] = useState(54);

  return (
    <div
      dir="ltr"
      className={cn(
        'relative overflow-hidden cx-cut-card border border-border bg-surface shadow-raised select-none',
        className,
      )}
    >
      {/* After (Full background layer) */}
      <div className="relative h-full w-full">
        {afterNode}
        <span className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-full border border-brand-xblue/40 bg-ink-950/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          {afterLabel}
        </span>
      </div>

      {/* Before (Clipped overlay layer) */}
      <div
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        style={{ clipPath: `inset(0 ${String(100 - position)}% 0 0)` }}
      >
        {beforeNode}
        <span className="absolute bottom-3 left-3 rounded-full border border-border bg-surface/90 px-2.5 py-1 text-[11px] font-semibold text-fg-muted backdrop-blur-sm">
          {beforeLabel}
        </span>
      </div>

      {/* Draggable vertical handle line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-brand-xblue shadow-[0_0_12px_rgba(63,107,250,0.8)]"
        style={{ left: `${String(position)}%` }}
      >
        <span className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-brand-600 text-white shadow-raised sm:h-9 sm:w-9">
          <MoveHorizontal className="h-4 w-4" />
        </span>
      </div>

      {/* Accessible range control */}
      <input
        type="range"
        min={10}
        max={90}
        value={position}
        aria-label={`${beforeLabel} vs ${afterLabel}`}
        onChange={(event) => {
          setPosition(Number(event.target.value));
        }}
        className="absolute inset-0 z-30 h-full w-full touch-none cursor-ew-resize opacity-0"
      />
    </div>
  );
}
