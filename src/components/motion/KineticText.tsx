import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { CRAFTX_EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';

export interface KineticTextProps {
  text: string;
  className?: string;
  delay?: number;
}

/**
 * Word-staggered blur-fade reveal inspired by Motion Primitives TextEffect & React Bits BlurText.
 * Automatically preserves unbroken phrasing in Arabic RTL so cursive glyphs remain connected.
 */
export function KineticText({ text, className, delay = 0 }: KineticTextProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const { i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl';

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  if (isRtl) {
    return (
      <motion.span
        initial={{ opacity: 0.92, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, delay, ease: CRAFTX_EASE }}
        className={cn('inline-block', className)}
      >
        {text}
      </motion.span>
    );
  }

  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${String(idx)}`}
          initial={{ opacity: 0.92, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.24,
            delay: delay + idx * 0.025,
            ease: CRAFTX_EASE,
          }}
          className="inline-block"
        >
          {word}
          {idx < words.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * Subtle specular shimmer text accent for badges & highlighted headline spans.
 */
export function ShinyText({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'bg-gradient-to-r from-accent-text via-sky-500 to-accent-text bg-[length:220%_100%] bg-clip-text text-transparent animate-shimmer',
        className,
      )}
    >
      {children}
    </span>
  );
}
