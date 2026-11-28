import type { Transition, Variants } from 'framer-motion';

export const CRAFTX_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MOTION_DURATION = {
  fast: 0.15,
  base: 0.24,
  slow: 0.36,
} as const;

export const craftxTransition: Transition = {
  duration: MOTION_DURATION.base,
  ease: CRAFTX_EASE,
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.slow,
      ease: CRAFTX_EASE,
    },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};
