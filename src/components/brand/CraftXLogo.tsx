import { cn } from '@/lib/utils';

export interface CraftXLogoProps {
  /** 'auto' adapts to theme; 'primary' forces Ink 950; 'reverse' forces White. */
  variant?: 'auto' | 'primary' | 'reverse';
  /** Layout orientation of the mark and wordmark. */
  layout?: 'stacked' | 'inline';
  className?: string;
}

/**
 * CraftX Team brand mark & wordmark faithful to Design System v1.0.
 * The X accent always remains X Blue 400 (#3F6BFA).
 */
export function CraftXLogo({
  variant = 'auto',
  layout = 'stacked',
  className,
}: CraftXLogoProps) {
  const inkColorClass =
    variant === 'primary'
      ? 'text-ink-950'
      : variant === 'reverse'
        ? 'text-white'
        : 'text-ink-950 dark:text-white';

  if (layout === 'inline') {
    return (
      <span
        dir="ltr"
        className={cn('inline-flex min-w-[96px] items-center gap-2.5 select-none', inkColorClass, className)}
      >
        <svg
          width="36"
          height="24"
          viewBox="0 0 120 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="h-6 w-auto shrink-0"
        >
          {/* Fused C + upper diagonal X */}
          <path
            d="M44 10C22.46 10 6 24.18 6 42C6 59.82 22.46 74 44 74C52.8 74 60.8 71.2 67.2 66.4L97.5 36.1L114 14H86.5L56.8 43.7C53.2 46.8 48.8 48.5 44 48.5C33.8 48.5 26 45.6 26 42C26 38.4 33.8 35.5 44 35.5C49.6 35.5 54.6 37.3 58.2 40.3L73.5 25C66 15.6 55.6 10 44 10Z"
            fill="currentColor"
          />
          {/* Forward diagonal X accent — always X Blue 400 (#3F6BFA) */}
          <path d="M84 48L108 74H79.5L69.5 62.5L84 48Z" fill="#3F6BFA" />
        </svg>
        <span className="font-heading text-lg font-bold tracking-[0.06em] uppercase leading-none">
          CRAFT<span className="text-xblue">X</span>
        </span>
      </span>
    );
  }

  return (
    <span
      dir="ltr"
      className={cn(
        'inline-flex min-w-[96px] flex-col items-center gap-1 select-none',
        inkColorClass,
        className,
      )}
    >
      <svg
        width="56"
        height="38"
        viewBox="0 0 120 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-8 w-auto shrink-0"
      >
        <path
          d="M44 10C22.46 10 6 24.18 6 42C6 59.82 22.46 74 44 74C52.8 74 60.8 71.2 67.2 66.4L97.5 36.1L114 14H86.5L56.8 43.7C53.2 46.8 48.8 48.5 44 48.5C33.8 48.5 26 45.6 26 42C26 38.4 33.8 35.5 44 35.5C49.6 35.5 54.6 37.3 58.2 40.3L73.5 25C66 15.6 55.6 10 44 10Z"
          fill="currentColor"
        />
        <path d="M84 48L108 74H79.5L69.5 62.5L84 48Z" fill="#3F6BFA" />
      </svg>
      <span className="font-heading text-sm font-bold tracking-[0.08em] uppercase leading-none">
        CRAFT<span className="text-xblue">X</span>
      </span>
    </span>
  );
}
