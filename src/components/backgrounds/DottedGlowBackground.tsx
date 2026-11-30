import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface DottedGlowBackgroundProps {
  className?: string;
  dotColorClass?: string;
}

const TWINKLE_POINTS = [
  { x: '12%', y: '22%', delay: 0, duration: 3.4 },
  { x: '28%', y: '68%', delay: 0.7, duration: 4.1 },
  { x: '44%', y: '18%', delay: 1.3, duration: 3.8 },
  { x: '63%', y: '52%', delay: 0.4, duration: 4.4 },
  { x: '78%', y: '26%', delay: 1.6, duration: 3.5 },
  { x: '86%', y: '74%', delay: 0.9, duration: 3.9 },
  { x: '34%', y: '41%', delay: 1.9, duration: 4.2 },
  { x: '56%', y: '81%', delay: 0.2, duration: 3.6 },
] as const;

/**
 * Architectural dotted glow background for high-emphasis dark Ink-950 panels and CTA monoliths.
 * Inspired by Aceternity DottedGlowBackground.
 */
export function DottedGlowBackground({
  className,
  dotColorClass = 'rgba(138, 168, 255, 0.26)',
}: DottedGlowBackgroundProps) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_85%_80%_at_50%_50%,black_45%,transparent_100%)]',
        className,
      )}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(${dotColorClass} 1.15px, transparent 1.15px)`,
          backgroundSize: '20px 20px',
        }}
      />

      {!prefersReduced &&
        TWINKLE_POINTS.map((point) => (
          <motion.span
            key={`${point.x}-${point.y}`}
            className="absolute h-1.5 w-1.5 rounded-full bg-brand-xblue shadow-[0_0_10px_2px_rgba(63,107,250,0.8)]"
            style={{ left: point.x, top: point.y }}
            animate={{
              opacity: [0.15, 0.95, 0.15],
              scale: [0.85, 1.35, 0.85],
            }}
            transition={{
              duration: point.duration,
              delay: point.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
    </div>
  );
}
