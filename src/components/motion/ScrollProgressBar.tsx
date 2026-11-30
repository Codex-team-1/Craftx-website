import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

/**
 * Hairline Electric X-Blue scroll progress indicator docked beneath the navbar.
 * Inspired by Motion Primitives ScrollProgress.
 */
export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] ltr:origin-left rtl:origin-right bg-gradient-to-r from-brand-600 via-brand-xblue to-sky-400"
      style={{ scaleX }}
    />
  );
}
