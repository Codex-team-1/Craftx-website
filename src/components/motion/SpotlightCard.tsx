import { useState, type HTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** CraftX signature cut-corner geometry (16px with 4px top inline-end cut, RTL-mirrored). */
  cutCorner?: boolean;
  /** Enables raised shadow elevation. */
  raised?: boolean;
  /** Enables rotating electric X-Blue border beam highlight. */
  borderBeam?: boolean;
  /** Forces dark Ink-950 contrast styling regardless of page theme. */
  darkSurface?: boolean;
  /** Custom spotlight radial tint. */
  spotlightColor?: string;
}

/**
 * Modern interactive Spotlight & Border-Beam card combining React Bits SpotlightCard,
 * Magic UI MagicCard/BorderBeam, and CraftX's signature cut-corner geometry.
 */
export function SpotlightCard({
  children,
  className,
  cutCorner = false,
  raised = false,
  borderBeam = false,
  darkSurface = false,
  spotlightColor,
  onMouseMove,
  onMouseEnter,
  onMouseLeave,
  ...rest
}: SpotlightCardProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const [hovered, setHovered] = useState(false);

  const defaultTint = darkSurface
    ? 'rgba(63, 107, 250, 0.22)'
    : 'rgba(63, 107, 250, 0.11)';

  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, ${spotlightColor ?? defaultTint}, transparent 75%)`;
  const borderHighlightBg = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(63, 107, 250, 0.55), transparent 72%)`;

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!prefersReduced) {
      const rect = event.currentTarget.getBoundingClientRect();
      mouseX.set(event.clientX - rect.left);
      mouseY.set(event.clientY - rect.top);
    }
    onMouseMove?.(event);
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseEnter={(event) => {
        setHovered(true);
        onMouseEnter?.(event);
      }}
      onMouseLeave={(event) => {
        setHovered(false);
        onMouseLeave?.(event);
      }}
      className={cn(
        'group relative overflow-hidden border transition-all duration-base ease-craft',
        cutCorner ? 'cx-cut-card' : 'rounded-card',
        darkSurface
          ? 'border-ink-800 bg-ink-950 text-white'
          : 'border-border bg-surface text-fg hover:border-brand-xblue/35',
        raised && 'shadow-raised',
        className,
      )}
      {...rest}
    >
      {/* Subtle rotating conic BorderBeam when enabled */}
      {borderBeam && !prefersReduced && <div aria-hidden="true" className="cx-border-beam z-20" />}

      {/* Cursor-reactive hairline border glow */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] p-px transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: borderHighlightBg,
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
      )}

      {/* Cursor-reactive surface radial spotlight */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: spotlightBg,
          }}
        />
      )}

      {/* Inner subtle top highlight edge */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 z-10 h-px',
          darkSurface
            ? 'bg-gradient-to-r from-transparent via-white/20 to-transparent'
            : 'bg-gradient-to-r from-transparent via-brand-xblue/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100',
        )}
      />

      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
  );
}
