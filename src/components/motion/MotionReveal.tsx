import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface MotionRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Scroll-reveal wrapper bound to CraftX motion tokens (350ms, ease [0.22, 1, 0.36, 1]).
 * Disables transform motion automatically when prefers-reduced-motion is active.
 */
export function MotionReveal({ children, delay = 0, className }: MotionRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
