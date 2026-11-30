import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface AnimatedIconProps {
  className?: string;
  hovered?: boolean;
  size?: number;
}

function useIconActive(controlledHover?: boolean) {
  const [selfHovered, setSelfHovered] = useState(false);
  const prefersReduced = useReducedMotion() ?? false;
  const active = !prefersReduced && (controlledHover ?? selfHovered);
  return {
    active,
    prefersReduced,
    bind:
      controlledHover === undefined
        ? {
            onMouseEnter: () => {
              setSelfHovered(true);
            },
            onMouseLeave: () => {
              setSelfHovered(false);
            },
          }
        : {},
  };
}

/**
 * Animated Duotone Globe icon (Web Development) — orbiting meridian & pulse ring.
 */
export function AnimatedGlobeIcon({ className, hovered, size = 24 }: AnimatedIconProps) {
  const { active, bind } = useIconActive(hovered);

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('shrink-0', className)}
      {...bind}
    >
      <circle cx="12" cy="12" r="9.5" fill="currentColor" fillOpacity={0.12} stroke="none" />
      <circle cx="12" cy="12" r="9.5" />
      <motion.path
        d="M2.5 12h19"
        strokeDasharray="20"
        animate={active ? { strokeDashoffset: [14, 0], opacity: [0.5, 1] } : { strokeDashoffset: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.ellipse
        cx="12"
        cy="12"
        rx="4"
        ry="9.5"
        style={{ transformOrigin: '12px 12px' }}
        animate={active ? { scaleX: [1, 1.5, 1] } : { scaleX: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.svg>
  );
}

/**
 * Animated Duotone Smartphone icon (Mobile Apps) — tactile screen card pop & tilt.
 */
export function AnimatedSmartphoneIcon({ className, hovered, size = 24 }: AnimatedIconProps) {
  const { active, bind } = useIconActive(hovered);

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('shrink-0', className)}
      animate={active ? { rotate: [-2, 2, 0], scale: 1.05 } : { rotate: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      {...bind}
    >
      <rect x="6" y="2.5" width="12" height="19" rx="3" fill="currentColor" fillOpacity={0.12} />
      <motion.rect
        x="8.5"
        y="6.5"
        width="7"
        height="5"
        rx="1.2"
        fill="currentColor"
        fillOpacity={0.28}
        strokeWidth={1.4}
        animate={active ? { y: [6.5, 5.5, 6.5], scale: [1, 1.06, 1] } : { y: 6.5, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      />
      <path d="M10.5 18h3" />
    </motion.svg>
  );
}

/**
 * Animated Duotone Layers icon (UI/UX Design) — isometric plates separating smoothly.
 */
export function AnimatedLayersIcon({ className, hovered, size = 24 }: AnimatedIconProps) {
  const { active, bind } = useIconActive(hovered);

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('shrink-0', className)}
      {...bind}
    >
      <motion.path
        d="M12 3 3 7.5 12 12l9-4.5L12 3Z"
        fill="currentColor"
        fillOpacity={0.18}
        animate={active ? { y: -1.8 } : { y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="m3 12 9 4.5 9-4.5"
        animate={active ? { y: 0.2 } : { y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="m3 16.5 9 4.5 9-4.5"
        animate={active ? { y: 1.8 } : { y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.svg>
  );
}

/**
 * Animated Duotone Sparkles icon (Branding & Logos) — twinkling geometric star burst.
 */
export function AnimatedSparklesIcon({ className, hovered, size = 24 }: AnimatedIconProps) {
  const { active, bind } = useIconActive(hovered);

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('shrink-0', className)}
      {...bind}
    >
      <motion.path
        d="M11 3.5 12.8 8.2 17.5 10 12.8 11.8 11 16.5 9.2 11.8 4.5 10 9.2 8.2 11 3.5Z"
        fill="currentColor"
        fillOpacity={0.18}
        animate={active ? { rotate: [0, 18, 0], scale: [1, 1.08, 1] } : { rotate: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: '11px 10px' }}
      />
      <motion.path
        d="M18.5 14.5 19.3 16.7 21.5 17.5 19.3 18.3 18.5 20.5 17.7 18.3 15.5 17.5 17.7 16.7 18.5 14.5Z"
        fill="currentColor"
        fillOpacity={0.28}
        animate={active ? { scale: [1, 1.25, 1], opacity: [0.7, 1, 0.8] } : { scale: 1, opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.08 }}
        style={{ transformOrigin: '18.5px 17.5px' }}
      />
    </motion.svg>
  );
}

/**
 * Animated Duotone Compass icon (Discovery step) — rotating needle.
 */
export function AnimatedCompassIcon({ className, hovered, size = 22 }: AnimatedIconProps) {
  const { active, bind } = useIconActive(hovered);

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('shrink-0', className)}
      {...bind}
    >
      <circle cx="12" cy="12" r="9.5" fill="currentColor" fillOpacity={0.12} />
      <motion.polygon
        points="15.8 8.2 13.7 13.7 8.2 15.8 10.3 10.3 15.8 8.2"
        fill="currentColor"
        fillOpacity={0.25}
        animate={active ? { rotate: [0, 35, -10, 0] } : { rotate: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: '12px 12px' }}
      />
    </motion.svg>
  );
}

/**
 * Animated Duotone Pen Nib icon (Design step).
 */
export function AnimatedPenToolIcon({ className, hovered, size = 22 }: AnimatedIconProps) {
  const { active, bind } = useIconActive(hovered);

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('shrink-0', className)}
      animate={active ? { rotate: [-6, 4, 0], y: [-1.5, 0] } : { rotate: 0, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      {...bind}
    >
      <path d="m12 19 7-7 2.5 2.5-7 7L12 19Z" fill="currentColor" fillOpacity={0.18} />
      <path d="m18 13-1.5-7.5L3 2.5l3 13.5L13.5 18l4.5-5Z" fill="currentColor" fillOpacity={0.12} />
      <path d="m3 2.5 7.6 7.6" />
      <circle cx="11.5" cy="11.5" r="1.75" />
    </motion.svg>
  );
}

/**
 * Animated Duotone Code Brackets icon (Development step).
 */
export function AnimatedCodeIcon({ className, hovered, size = 22 }: AnimatedIconProps) {
  const { active, bind } = useIconActive(hovered);

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('shrink-0', className)}
      {...bind}
    >
      <rect x="2.5" y="4" width="19" height="16" rx="3.5" fill="currentColor" fillOpacity={0.1} stroke="none" />
      <motion.path
        d="m8.5 8.5-4 3.5 4 3.5"
        animate={active ? { x: -1.5 } : { x: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="m15.5 8.5 4 3.5-4 3.5"
        animate={active ? { x: 1.5 } : { x: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="m13.5 6.5-3 11"
        animate={active ? { scaleY: [1, 1.12, 1] } : { scaleY: 1 }}
        transition={{ duration: 0.35 }}
      />
    </motion.svg>
  );
}

/**
 * Animated Duotone Rocket icon (Launch step).
 */
export function AnimatedRocketIcon({ className, hovered, size = 22 }: AnimatedIconProps) {
  const { active, bind } = useIconActive(hovered);

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('shrink-0', className)}
      animate={active ? { x: 1.5, y: -1.5 } : { x: 0, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      {...bind}
    >
      <path
        d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z"
        fill="currentColor"
        fillOpacity={0.28}
      />
      <path
        d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z"
        fill="currentColor"
        fillOpacity={0.14}
      />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </motion.svg>
  );
}

/**
 * Animated Duotone ShieldCheck icon (Support step).
 */
export function AnimatedShieldCheckIcon({ className, hovered, size = 22 }: AnimatedIconProps) {
  const { active, bind } = useIconActive(hovered);

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('shrink-0', className)}
      {...bind}
    >
      <path
        d="M12 2.5 4.5 5.8v5.5c0 4.9 3.2 9.4 7.5 10.7 4.3-1.3 7.5-5.8 7.5-10.7V5.8L12 2.5Z"
        fill="currentColor"
        fillOpacity={0.14}
      />
      <motion.path
        d="m9 12 2 2 4-4"
        strokeDasharray="12"
        animate={active ? { strokeDashoffset: [10, 0], scale: [0.9, 1.08, 1] } : { strokeDashoffset: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: '12px 12px' }}
      />
    </motion.svg>
  );
}

/**
 * Animated Sun / Moon icon for ThemeToggle.
 */
export function AnimatedSunMoonIcon({
  isDark,
  className,
}: {
  isDark: boolean;
  className?: string;
}) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <motion.svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('shrink-0', className)}
      initial={false}
      animate={prefersReduced ? undefined : { rotate: isDark ? 0 : 90 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {isDark ? (
        <>
          <circle cx="12" cy="12" r="4.5" fill="currentColor" fillOpacity={0.2} />
          <path d="M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </>
      ) : (
        <path
          d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"
          fill="currentColor"
          fillOpacity={0.18}
        />
      )}
    </motion.svg>
  );
}

/**
 * Modern animated Duotone Languages / Script-Switch icon for LanguageSwitcher.
 * Pairs dual script tiles (Latin + Arabic curve) with an orbiting swap arc.
 */
export function AnimatedLanguagesIcon({ className, hovered, size = 16 }: AnimatedIconProps) {
  const { active, bind } = useIconActive(hovered);

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('shrink-0', className)}
      {...bind}
    >
      {/* Top-left Latin tile */}
      <motion.g
        animate={active ? { x: -0.75, y: -0.75 } : { x: 0, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <rect x="2.75" y="2.75" width="11" height="11" rx="3" fill="currentColor" fillOpacity={0.18} />
        <path d="M6.4 10.75 8.25 5.75 10.1 10.75" />
        <path d="M7.05 9.25h2.4" />
      </motion.g>

      {/* Bottom-right Script tile */}
      <motion.g
        animate={active ? { x: 0.75, y: 0.75 } : { x: 0, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <rect x="10.25" y="10.25" width="11" height="11" rx="3" fill="currentColor" fillOpacity={0.1} />
        <path d="M13.25 14.25h5" />
        <path d="M15.75 12.75v1.5" />
        <path d="M13.6 18.1c1.7-.2 3.1-1.35 3.65-3.85" />
      </motion.g>

      {/* Top-right orbital swap indicator */}
      <motion.path
        d="M17.25 4.25a4 4 0 0 1 2.9 3.4"
        strokeDasharray="8"
        animate={active ? { opacity: [0.5, 1], strokeDashoffset: [6, 0] } : { opacity: 0.85, strokeDashoffset: 0 }}
        transition={{ duration: 0.35 }}
      />
      <path d="M19.2 6.85l.95.9.95-.9" />
    </motion.svg>
  );
}
