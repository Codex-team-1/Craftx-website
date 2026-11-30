import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface SmartImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  srcSet?: string;
  sizes?: string;
  className?: string;
  fallbackLabel?: string;
  fallbackClassName?: string;
  fallbackNode?: ReactNode;
  eager?: boolean;
}

/**
 * Image component with explicit dimensions, responsive hints, lazy loading, and a clean CraftX
 * branded placeholder or custom visual artwork fallback when local asset files are absent.
 */
export function SmartImage({
  src,
  alt,
  width,
  height,
  srcSet,
  sizes,
  className,
  fallbackLabel,
  fallbackClassName,
  fallbackNode,
  eager = false,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    if (fallbackNode) {
      return (
        <div role="img" aria-label={alt} className={cn('h-full w-full', className)}>
          {fallbackNode}
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-bg-subtle to-surface-muted p-6 text-center',
          fallbackClassName,
          className,
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -end-10 h-32 w-32 rotate-12 bg-xblue/15"
        />
        <span className="relative z-10 font-heading text-small font-bold text-fg-muted">
          {fallbackLabel ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => {
        setHasError(true);
      }}
      className={cn('h-full w-full object-cover', className)}
    />
  );
}
