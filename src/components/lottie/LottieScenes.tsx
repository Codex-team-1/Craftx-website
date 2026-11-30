import { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CRAFTX_EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';

export interface LottieSceneProps {
  className?: string;
}

/**
 * 01 · Web Development Lottie Scene
 * Modeled after IconScout "Free Web Design Layout Animation" (5967188) & "Web Template 3D Icon" (3463357).
 * Shows modular UI layout cards gliding cleanly into a 3-column browser canvas.
 */
export function WebLayoutLottie({ className }: LottieSceneProps) {
  const uid = useId();
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <div dir="ltr" aria-hidden="true" className={cn('relative flex items-center justify-center', className)}>
      <svg viewBox="0 0 220 150" fill="none" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id={`${uid}-blue`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#2A4FD6" />
          </linearGradient>
        </defs>

        {/* Browser window frame */}
        <rect
          x="14"
          y="14"
          width="192"
          height="122"
          rx="14"
          className="fill-surface stroke-border"
          strokeWidth="1.5"
        />
        {/* Top chrome bar */}
        <rect x="14" y="14" width="192" height="24" rx="14" className="fill-bg-subtle" />
        <rect x="14" y="28" width="192" height="10" className="fill-bg-subtle" />
        <line x1="14" y1="38" x2="206" y2="38" className="stroke-border" strokeWidth="1" />
        <circle cx="28" cy="26" r="2.8" fill="#F87171" />
        <circle cx="38" cy="26" r="2.8" fill="#FBBF24" />
        <circle cx="48" cy="26" r="2.8" fill="#34D399" />
        <rect x="64" y="22" width="84" height="8" rx="4" className="fill-surface-muted" />
        <rect x="166" y="22" width="28" height="8" rx="4" fill="#3F6BFA" fillOpacity="0.25" />

        {/* Column 1 Card */}
        <motion.g
          animate={prefersReduced ? undefined : { y: [0, -3, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="26" y="49" width="52" height="72" rx="8" className="fill-bg-subtle stroke-border" strokeWidth="1" />
          <rect x="33" y="57" width="38" height="22" rx="5" fill={`url(#${uid}-blue)`} fillOpacity="0.22" />
          <circle cx="42" cy="68" r="4" fill="#3F6BFA" />
          <rect x="33" y="86" width="34" height="5" rx="2.5" className="fill-fg-subtle/40" />
          <rect x="33" y="96" width="24" height="4" rx="2" className="fill-fg-subtle/25" />
          <rect x="33" y="106" width="38" height="7" rx="3.5" fill="#3F6BFA" fillOpacity="0.8" />
        </motion.g>

        {/* Column 2 Animated Sliding Card */}
        <motion.g
          animate={prefersReduced ? undefined : { y: [2, -5, 2] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        >
          <rect x="84" y="49" width="52" height="72" rx="8" fill="#0F1729" stroke="#3F6BFA" strokeOpacity="0.6" strokeWidth="1.25" />
          <rect x="91" y="57" width="38" height="22" rx="5" fill={`url(#${uid}-blue)`} />
          <rect x="91" y="86" width="36" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.85" />
          <rect x="91" y="96" width="26" height="4" rx="2" fill="#94A3B8" />
          <rect x="91" y="106" width="38" height="7" rx="3.5" fill="#34D399" />
        </motion.g>

        {/* Column 3 Card */}
        <motion.g
          animate={prefersReduced ? undefined : { y: [-2, 3, -2] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        >
          <rect x="142" y="49" width="52" height="72" rx="8" className="fill-bg-subtle stroke-border" strokeWidth="1" />
          <rect x="149" y="57" width="38" height="22" rx="5" className="fill-surface-muted" />
          <rect x="149" y="86" width="32" height="5" rx="2.5" className="fill-fg-subtle/40" />
          <rect x="149" y="96" width="28" height="4" rx="2" className="fill-fg-subtle/25" />
          <rect x="149" y="106" width="30" height="7" rx="3.5" fill="#60A5FA" fillOpacity="0.45" />
        </motion.g>
      </svg>
    </div>
  );
}

/**
 * 02 · Mobile Apps Lottie Scene
 * Modeled after IconScout "Free Mobile Development Animation" (7544216 / 7696400).
 * Smartphone frame with pulsing `< >` brackets and sliding live screen notification card.
 */
export function MobileDevLottie({ className }: LottieSceneProps) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <div dir="ltr" aria-hidden="true" className={cn('relative flex items-center justify-center', className)}>
      <svg viewBox="0 0 220 150" fill="none" className="h-full w-full overflow-visible">
        {/* Soft ambient ring */}
        <motion.circle
          cx="110"
          cy="75"
          r="52"
          stroke="#3F6BFA"
          strokeOpacity="0.22"
          strokeWidth="1.25"
          strokeDasharray="5 5"
          animate={prefersReduced ? undefined : { rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '110px 75px' }}
        />

        {/* Phone Body */}
        <rect x="74" y="14" width="72" height="122" rx="15" fill="#0F1729" stroke="#3F6BFA" strokeOpacity="0.55" strokeWidth="1.5" />
        <rect x="80" y="21" width="60" height="108" rx="10" fill="#17233D" />
        <rect x="98" y="24" width="24" height="4" rx="2" fill="#0B1120" />

        {/* Pulsing `< />` Code Core */}
        <motion.g
          animate={prefersReduced ? undefined : { scale: [1, 1.07, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '110px 58px' }}
        >
          <rect x="87" y="36" width="46" height="36" rx="8" fill="#3F6BFA" fillOpacity="0.18" stroke="#60A5FA" strokeOpacity="0.45" />
          <path d="M101 49L95 54L101 59" stroke="#60A5FA" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M119 49L125 54L119 59" stroke="#60A5FA" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M113 46L107 62" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </motion.g>

        {/* Sliding UI Order Card */}
        <motion.g
          animate={prefersReduced ? undefined : { x: [0, 8, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="58" y="80" width="104" height="34" rx="9" className="fill-surface stroke-border" strokeWidth="1.25" />
          <circle cx="73" cy="97" r="7" fill="#12805C" fillOpacity="0.18" />
          <path d="M70 97L72.2 99.2L76.5 94.8" stroke="#12805C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="86" y="90" width="46" height="5" rx="2.5" className="fill-fg" fillOpacity="0.85" />
          <rect x="86" y="99" width="32" height="4" rx="2" className="fill-fg-subtle/50" />
          <rect x="139" y="92" width="15" height="10" rx="5" fill="#3F6BFA" />
        </motion.g>
      </svg>
    </div>
  );
}

/**
 * 03 · UI/UX Design Lottie Scene
 * Modeled after IconScout "Free Website Design Animation" (5967183).
 * Vector pen tool tracing a glowing Bezier curve over modular wireframe components.
 */
export function UiUxPenLottie({ className }: LottieSceneProps) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <div dir="ltr" aria-hidden="true" className={cn('relative flex items-center justify-center', className)}>
      <svg viewBox="0 0 220 150" fill="none" className="h-full w-full overflow-visible">
        {/* Artboard Canvas */}
        <rect x="24" y="18" width="172" height="114" rx="14" className="fill-surface stroke-border" strokeWidth="1.5" />

        {/* Wireframe grid lines */}
        <rect x="38" y="32" width="66" height="42" rx="8" className="fill-bg-subtle stroke-border" strokeWidth="1" />
        <rect x="114" y="32" width="68" height="18" rx="6" fill="#3F6BFA" fillOpacity="0.16" />
        <rect x="114" y="56" width="52" height="8" rx="4" className="fill-surface-muted" />
        <rect x="114" y="68" width="40" height="6" rx="3" className="fill-surface-muted" />

        {/* Bezier Curve Path & Anchor Nodes */}
        <motion.path
          d="M42 110 C70 72, 108 118, 136 86 C152 68, 168 78, 180 60"
          stroke="#3F6BFA"
          strokeWidth="2.5"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          animate={prefersReduced ? { strokeDashoffset: 0 } : { strokeDashoffset: [0.85, 0, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: CRAFTX_EASE }}
        />

        {/* Tangent Handle Line */}
        <line x1="76" y1="84" x2="132" y2="84" stroke="#60A5FA" strokeWidth="1" strokeDasharray="3 3" />
        <rect x="38" y="106" width="8" height="8" rx="2" fill="#FFFFFF" stroke="#3F6BFA" strokeWidth="1.75" />
        <circle cx="104" cy="95" r="4" fill="#3F6BFA" stroke="#FFFFFF" strokeWidth="1.5" />
        <rect x="175" y="55" width="8" height="8" rx="2" fill="#34D399" stroke="#FFFFFF" strokeWidth="1.5" />

        {/* Floating Vector Pen Nib */}
        <motion.g
          animate={
            prefersReduced
              ? undefined
              : {
                  x: [0, 32, 0],
                  y: [0, -14, 0],
                }
          }
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M128 92 L148 72 L156 80 L136 100 L124 104 Z"
            fill="#0F1729"
            stroke="#60A5FA"
            strokeWidth="1.4"
          />
          <circle cx="141" cy="87" r="2.2" fill="#60A5FA" />
        </motion.g>
      </svg>
    </div>
  );
}

/**
 * 04 · Branding & Logos Lottie Scene
 * Modeled after IconScout "Free Choose Your Colors Animation" (4308326) & "Free Layer Animation" (11127031).
 * Stacked isometric brand planes shifting over CraftX's signature geometric curve & swatches.
 */
export function BrandingPaletteLottie({ className }: LottieSceneProps) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <div dir="ltr" aria-hidden="true" className={cn('relative flex items-center justify-center', className)}>
      <svg viewBox="0 0 220 150" fill="none" className="h-full w-full overflow-visible">
        {/* Dark Brand Specimen Card */}
        <rect x="20" y="18" width="124" height="114" rx="14" fill="#0F1729" stroke="#3F6BFA" strokeOpacity="0.45" strokeWidth="1.4" />

        {/* CraftX C+X Mark inside */}
        <g transform="translate(46, 36) scale(0.6)">
          <path
            d="M44 10C22.46 10 6 24.18 6 42C6 59.82 22.46 74 44 74C52.8 74 60.8 71.2 67.2 66.4L97.5 36.1L114 14H86.5L56.8 43.7C53.2 46.8 48.8 48.5 44 48.5C33.8 48.5 26 45.6 26 42C26 38.4 33.8 35.5 44 35.5C49.6 35.5 54.6 37.3 58.2 40.3L73.5 25C66 15.6 55.6 10 44 10Z"
            fill="#FFFFFF"
          />
          <motion.path
            d="M84 48L108 74H79.5L69.5 62.5L84 48Z"
            fill="#3F6BFA"
            animate={prefersReduced ? undefined : { opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />
        </g>

        {/* Swatch Dots */}
        <circle cx="42" cy="112" r="7" fill="#FFFFFF" />
        <circle cx="62" cy="112" r="7" fill="#3F6BFA" />
        <circle cx="82" cy="112" r="7" fill="#60A5FA" />
        <rect x="98" y="108" width="32" height="8" rx="4" fill="#1E293B" />

        {/* Stacked Isometric Layers (Free Layer Animation 11127031 inspired) */}
        <motion.path
          d="M170 86 L198 100 L170 114 L142 100 Z"
          fill="#1B2640"
          stroke="#60A5FA"
          strokeOpacity="0.4"
          animate={prefersReduced ? undefined : { y: [0, 3, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M170 66 L198 80 L170 94 L142 80 Z"
          fill="#2A4FD6"
          stroke="#93C5FD"
          strokeOpacity="0.6"
          animate={prefersReduced ? undefined : { y: [0, -1, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
        />
        <motion.path
          d="M170 44 L198 58 L170 72 L142 58 Z"
          fill="#60A5FA"
          stroke="#FFFFFF"
          strokeOpacity="0.85"
          animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        />
      </svg>
    </div>
  );
}

/**
 * Our Process Step Mini Lottie Animations (Steps 01–05)
 * Modeled after IconScout Free Website Animation Pack (165836 & 113264).
 */
export function ProcessStepLottie({ stepIndex, className }: { stepIndex: number; className?: string }) {
  const prefersReduced = useReducedMotion() ?? false;

  if (stepIndex === 0) {
    // 01 Discovery: Searching & aligning dots
    return (
      <svg viewBox="0 0 88 52" fill="none" aria-hidden="true" className={cn('h-12 w-20', className)}>
        <rect x="4" y="10" width="52" height="32" rx="8" className="fill-bg-subtle stroke-border" />
        <rect x="12" y="20" width="24" height="4" rx="2" fill="#3F6BFA" fillOpacity="0.45" />
        <rect x="12" y="28" width="16" height="4" rx="2" className="fill-fg-subtle/40" />
        <motion.g
          animate={prefersReduced ? undefined : { x: [0, 4, 0], y: [0, -3, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="62" cy="24" r="12" fill="#3F6BFA" fillOpacity="0.14" stroke="#3F6BFA" strokeWidth="1.75" />
          <line x1="71" y1="33" x2="79" y2="41" stroke="#3F6BFA" strokeWidth="2.4" strokeLinecap="round" />
        </motion.g>
      </svg>
    );
  }

  if (stepIndex === 1) {
    // 02 Design: Wireframe + color swatch oscillation
    return (
      <svg viewBox="0 0 88 52" fill="none" aria-hidden="true" className={cn('h-12 w-20', className)}>
        <rect x="6" y="8" width="48" height="36" rx="8" className="fill-bg-subtle stroke-border" />
        <rect x="12" y="14" width="36" height="12" rx="4" fill="#3F6BFA" fillOpacity="0.22" />
        <rect x="12" y="30" width="16" height="8" rx="3" className="fill-surface-muted" />
        <rect x="32" y="30" width="16" height="8" rx="3" className="fill-surface-muted" />
        <motion.circle
          cx="68"
          cy="20"
          r="9"
          fill="#60A5FA"
          animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="68"
          cy="34"
          r="7"
          fill="#2A4FD6"
          animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
    );
  }

  if (stepIndex === 2) {
    // 03 Development: Animated code terminal bars
    return (
      <svg viewBox="0 0 88 52" fill="none" aria-hidden="true" className={cn('h-12 w-20', className)}>
        <rect x="6" y="8" width="76" height="36" rx="8" fill="#0F1729" stroke="#3F6BFA" strokeOpacity="0.4" />
        <motion.rect
          x="14"
          y="17"
          width="28"
          height="4"
          rx="2"
          fill="#60A5FA"
          style={{ transformOrigin: '14px 19px' }}
          animate={prefersReduced ? undefined : { scaleX: [0.72, 1.32, 0.72] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
        <rect x="14" y="25" width="44" height="4" rx="2" fill="#475569" />
        <motion.rect
          x="14"
          y="33"
          width="32"
          height="4"
          rx="2"
          fill="#34D399"
          style={{ transformOrigin: '14px 35px' }}
          animate={prefersReduced ? undefined : { scaleX: [0.75, 1.55, 0.75] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        />
      </svg>
    );
  }

  if (stepIndex === 3) {
    // 04 Launch: Rocket / Radar launch pulse
    return (
      <svg viewBox="0 0 88 52" fill="none" aria-hidden="true" className={cn('h-12 w-20', className)}>
        <motion.circle
          cx="44"
          cy="26"
          r="18"
          stroke="#3F6BFA"
          strokeWidth="1.2"
          animate={prefersReduced ? undefined : { scale: [0.8, 1.25], opacity: [0.65, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
          style={{ transformOrigin: '44px 26px' }}
        />
        <circle cx="44" cy="26" r="14" fill="#3F6BFA" fillOpacity="0.16" />
        <motion.path
          d="M44 15L50 28H46V35H42V28H38L44 15Z"
          fill="#3F6BFA"
          animate={prefersReduced ? undefined : { y: [1, -3, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
    );
  }

  // 05 Support: Verified shield + smooth check pulse
  return (
    <svg viewBox="0 0 88 52" fill="none" aria-hidden="true" className={cn('h-12 w-20', className)}>
      <path
        d="M44 8L24 16V27C24 37 32.5 44 44 47C55.5 44 64 37 64 27V16L44 8Z"
        fill="#12805C"
        fillOpacity="0.14"
        stroke="#12805C"
        strokeWidth="1.5"
      />
      <motion.path
        d="M36 27L41.5 32.5L53 21"
        stroke="#12805C"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={prefersReduced ? undefined : { scale: [0.92, 1.08, 0.92] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '44px 27px' }}
      />
    </svg>
  );
}

/**
 * FAQ Question Lottie Scene
 * Sleek CraftX precision Q&A cards with animated query mark & synced answer lines.
 */
export function FaqQuestionLottie({ className }: LottieSceneProps) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <div dir="ltr" aria-hidden="true" className={cn('relative flex items-center justify-center', className)}>
      <svg viewBox="0 0 220 110" fill="none" className="h-full w-full overflow-visible">
        {/* Back subtle layer card */}
        <rect
          x="32"
          y="14"
          width="156"
          height="82"
          rx="14"
          className="fill-surface stroke-border"
          strokeWidth="1.25"
        />

        {/* Animated Question Row */}
        <rect x="44" y="25" width="132" height="26" rx="8" className="fill-bg-subtle stroke-border" strokeWidth="1" />
        <motion.g
          animate={prefersReduced ? undefined : { scale: [1, 1.08, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '59px 38px' }}
        >
          <circle cx="59" cy="38" r="8.5" fill="#3F6BFA" fillOpacity="0.16" />
          <path
            d="M56.8 35.8C56.8 34.4 57.8 33.5 59.1 33.5C60.5 33.5 61.3 34.3 61.3 35.5C61.3 36.6 60.4 37.2 59.6 37.7C59.1 38 59 38.4 59 39.2"
            stroke="#3F6BFA"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="59" cy="41.8" r="1" fill="#3F6BFA" />
        </motion.g>
        <rect x="74" y="34" width="66" height="4" rx="2" className="fill-fg" fillOpacity="0.75" />
        <rect x="74" y="41" width="42" height="3" rx="1.5" className="fill-fg-subtle/50" />
        <circle cx="163" cy="38" r="5" fill="#3F6BFA" fillOpacity="0.12" />
        <path d="M161 37.2L163 39.2L165 37.2" stroke="#3F6BFA" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />

        {/* Answer Response Card */}
        <motion.g
          animate={prefersReduced ? undefined : { y: [0, -2.5, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="44" y="57" width="132" height="30" rx="8" fill="#0F1729" stroke="#3F6BFA" strokeOpacity="0.45" strokeWidth="1.15" />
          <circle cx="59" cy="72" r="7" fill="#12805C" fillOpacity="0.24" />
          <path d="M56 72L58.2 74.2L62.2 70" stroke="#34D399" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="73" y="66.5" width="84" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.88" />
          <rect x="73" y="74.5" width="58" height="3.5" rx="1.75" fill="#93C5FD" fillOpacity="0.7" />
        </motion.g>
      </svg>
    </div>
  );
}

/**
 * CTA Banner Rocket Launch Lottie Scene
 * Modeled after IconScout "Free Rocket Animation" (3205485), recolored to CraftX Ink-950 / X-Blue / White.
 */
export function RocketLaunchLottie({ className }: LottieSceneProps) {
  const uid = useId();
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <div dir="ltr" aria-hidden="true" className={cn('relative flex items-center justify-center', className)}>
      <svg viewBox="0 0 140 140" fill="none" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id={`${uid}-rocket`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#DCE4FF" />
          </linearGradient>
          <linearGradient id={`${uid}-flame`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#3F6BFA" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Speed lines */}
        <motion.line
          x1="34"
          y1="82"
          x2="20"
          y2="96"
          stroke="#60A5FA"
          strokeOpacity="0.5"
          strokeWidth="2"
          strokeLinecap="round"
          animate={prefersReduced ? undefined : { opacity: [0.2, 0.9, 0.2], y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
        <motion.line
          x1="106"
          y1="82"
          x2="120"
          y2="96"
          stroke="#60A5FA"
          strokeOpacity="0.5"
          strokeWidth="2"
          strokeLinecap="round"
          animate={prefersReduced ? undefined : { opacity: [0.2, 0.9, 0.2], y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, delay: 0.3 }}
        />

        {/* Animated Rocket Group */}
        <motion.g
          animate={prefersReduced ? undefined : { y: [0, -7, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Exhaust Plume */}
          <motion.path
            d="M61 98 L70 128 L79 98 Z"
            fill={`url(#${uid}-flame)`}
            animate={prefersReduced ? undefined : { scaleY: [0.85, 1.25, 0.85] }}
            transition={{ duration: 0.65, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '70px 98px' }}
          />
          {/* Fins */}
          <path d="M52 72 L38 92 L54 88 Z" fill="#3F6BFA" />
          <path d="M88 72 L102 92 L86 88 Z" fill="#3F6BFA" />
          {/* Rocket Hull */}
          <path
            d="M70 18 C86 34 90 62 86 92 H54 C50 62 54 34 70 18 Z"
            fill={`url(#${uid}-rocket)`}
          />
          {/* Nose Cone Accent */}
          <path d="M70 18 C78 26 82 36 84 44 H56 C58 36 62 26 70 18 Z" fill="#3F6BFA" />
          {/* Glowing Porthole */}
          <circle cx="70" cy="60" r="10" fill="#0F1729" stroke="#60A5FA" strokeWidth="2.5" />
          <circle cx="67" cy="57" r="3" fill="#93C5FD" />
        </motion.g>
      </svg>
    </div>
  );
}

/**
 * Contact Page & Confirmation Send-Message Lottie Scene
 * Modeled after IconScout "Free Send Message Animation" (15705985) & "Email 3D Icon" (3463358).
 */
export function SendMessageLottie({ className }: LottieSceneProps) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <div dir="ltr" aria-hidden="true" className={cn('relative flex items-center justify-center', className)}>
      <svg viewBox="0 0 180 120" fill="none" className="h-full w-full overflow-visible">
        <rect x="20" y="24" width="112" height="74" rx="14" fill="#0F1729" stroke="#3F6BFA" strokeOpacity="0.5" strokeWidth="1.5" />
        <path d="M26 32 L76 66 L126 32" stroke="#60A5FA" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

        {/* Dashed flight arc */}
        <path d="M98 76 C116 68, 128 52, 138 38" stroke="#60A5FA" strokeOpacity="0.55" strokeWidth="1.75" strokeDasharray="4 4" />

        {/* Paper Plane flying */}
        <motion.g
          animate={prefersReduced ? undefined : { x: [0, 7, 0], y: [0, -6, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M114 36 L160 18 L142 64 L132 46 Z" fill="#3F6BFA" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.25" strokeLinejoin="round" />
          <path d="M160 18 L132 46" stroke="#93C5FD" strokeWidth="1.4" />
        </motion.g>
      </svg>
    </div>
  );
}
