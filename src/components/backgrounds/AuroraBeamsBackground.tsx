import { useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface AuroraBeamsBackgroundProps {
  className?: string;
  intensity?: 'subtle' | 'medium' | 'vivid';
  darkSurface?: boolean;
}

/**
 * Ambient layered Electric X-Blue aurora glow & diagonal architectural light beams.
 * GPU-composited radial gradients and diagonal shafts inspired by Aceternity Beams & Raycast.
 */
export function AuroraBeamsBackground({
  className,
  intensity = 'medium',
  darkSurface = false,
}: AuroraBeamsBackgroundProps) {
  const prefersReduced = useReducedMotion() ?? false;

  const opacityMap = {
    subtle: darkSurface ? 'opacity-45' : 'opacity-55',
    medium: darkSurface ? 'opacity-70' : 'opacity-75',
    vivid: darkSurface ? 'opacity-90' : 'opacity-90',
  } as const;

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden select-none',
        opacityMap[intensity],
        className,
      )}
    >
      {/* Top primary X-Blue atmospheric radial glow */}
      <div
        className={cn(
          'absolute -top-36 start-1/2 h-[440px] w-[760px] -translate-x-1/2 rtl:translate-x-1/2 rounded-full blur-[110px]',
          !prefersReduced && 'animate-aurora',
          darkSurface
            ? 'bg-gradient-to-tr from-brand-600/35 via-brand-xblue/30 to-sky-400/20'
            : 'bg-gradient-to-tr from-brand-xblue/15 via-brand-600/12 to-sky-300/15 dark:from-brand-600/25 dark:via-brand-xblue/25 dark:to-sky-400/15',
        )}
      />

      {/* Secondary corner counterbalance orb */}
      <div
        className={cn(
          'absolute -bottom-32 end-[-6%] h-[360px] w-[420px] rounded-full blur-[100px]',
          darkSurface
            ? 'bg-brand-xblue/25'
            : 'bg-brand-100/70 dark:bg-brand-xblue/15',
        )}
      />

      {/* Diagonal precision light shafts (Human curve x precise engineering) */}
      <div className="absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black_30%,transparent_100%)]">
        <div
          className={cn(
            'absolute -top-24 start-[14%] h-[520px] w-px rotate-[24deg] bg-gradient-to-b from-transparent via-brand-xblue/45 to-transparent',
            darkSurface ? 'opacity-65' : 'opacity-45 dark:opacity-60',
          )}
        />
        <div
          className={cn(
            'absolute -top-16 start-[46%] h-[560px] w-[2px] rotate-[24deg] bg-gradient-to-b from-transparent via-brand-xblue/35 to-transparent',
            darkSurface ? 'opacity-55' : 'opacity-35 dark:opacity-50',
          )}
        />
        <div
          className={cn(
            'absolute -top-24 end-[18%] h-[480px] w-px rotate-[24deg] bg-gradient-to-b from-transparent via-sky-400/45 to-transparent',
            darkSurface ? 'opacity-60' : 'opacity-35 dark:opacity-55',
          )}
        />
      </div>
    </div>
  );
}
