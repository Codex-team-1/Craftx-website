import { useId, useState, type MouseEvent } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface InteractiveGridBackgroundProps {
  variant?: 'grid' | 'dots' | 'blueprint';
  className?: string;
  cellSize?: number;
  interactive?: boolean;
}

/**
 * Architectural interactive grid & dot-matrix background with smooth cursor illumination.
 * Inspired by Magic UI InteractiveGridPattern & React Bits DotGrid, tuned for CraftX Light/Dark modes.
 */
export function InteractiveGridBackground({
  variant = 'grid',
  className,
  cellSize = 44,
  interactive = true,
}: InteractiveGridBackgroundProps) {
  const patternId = useId();
  const prefersReduced = useReducedMotion() ?? false;
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);
  const [isInside, setIsInside] = useState(false);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!interactive || prefersReduced) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
    if (!isInside) {
      setIsInside(true);
    }
  };

  const handleMouseLeave = () => {
    setIsInside(false);
  };

  const spotlightMask = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, black 0%, transparent 75%)`;

  return (
    <div
      aria-hidden="true"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn('absolute inset-0 overflow-hidden', !interactive && 'pointer-events-none', className)}
    >
      {/* Base faint grid / dot layer masked smoothly toward edges */}
      <svg
        className="pointer-events-none h-full w-full [mask-image:radial-gradient(ellipse_80%_75%_at_50%_35%,black_40%,transparent_100%)]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {variant === 'dots' ? (
            <pattern
              id={`${patternId}-base`}
              width={cellSize / 2}
              height={cellSize / 2}
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1.5" cy="1.5" r="1.15" className="fill-ink-400/25 dark:fill-ink-400/20" />
            </pattern>
          ) : (
            <pattern
              id={`${patternId}-base`}
              width={cellSize}
              height={cellSize}
              patternUnits="userSpaceOnUse"
            >
              <path
                d={`M ${String(cellSize)} 0 L 0 0 0 ${String(cellSize)}`}
                fill="none"
                strokeWidth="1"
                className="stroke-ink-400/15 dark:stroke-ink-400/12"
              />
              {variant === 'blueprint' && (
                <circle
                  cx="0"
                  cy="0"
                  r="1.35"
                  className="fill-brand-xblue/30 dark:fill-brand-xblue/35"
                />
              )}
            </pattern>
          )}
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId}-base)`} />
      </svg>

      {/* Interactive X-Blue illuminated grid overlay following cursor */}
      {interactive && !prefersReduced && (
        <motion.div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: isInside ? 1 : 0,
            WebkitMaskImage: spotlightMask,
            maskImage: spotlightMask,
          }}
        >
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id={`${patternId}-active`}
                width={variant === 'dots' ? cellSize / 2 : cellSize}
                height={variant === 'dots' ? cellSize / 2 : cellSize}
                patternUnits="userSpaceOnUse"
              >
                {variant === 'dots' ? (
                  <circle cx="1.5" cy="1.5" r="1.6" className="fill-brand-xblue/80" />
                ) : (
                  <>
                    <path
                      d={`M ${String(cellSize)} 0 L 0 0 0 ${String(cellSize)}`}
                      fill="none"
                      strokeWidth="1.25"
                      className="stroke-brand-xblue/65"
                    />
                    <rect
                      x="1"
                      y="1"
                      width={cellSize - 2}
                      height={cellSize - 2}
                      className="fill-brand-xblue/[0.06]"
                    />
                  </>
                )}
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${patternId}-active)`} />
          </svg>
        </motion.div>
      )}
    </div>
  );
}
