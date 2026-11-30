import { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TiltCard } from '@/components/motion/TiltCard';
import { CRAFTX_EASE } from '@/lib/motion';

/**
 * Clean 3D-shaded Studio Monitor & Foreground Smartphone vector illustration.
 * Modeled after IconScout's Web 3D Icon Pack, tuned to CraftX's Ink-950 + Electric X-Blue palette.
 */
export function HeroIllustration() {
  const uid = useId();
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <TiltCard maxTilt={5} className="mx-auto w-full max-w-[540px]">
      <div
        dir="ltr"
        aria-hidden="true"
        className="relative flex aspect-[1.12/1] w-full items-center justify-center select-none"
      >
        {/* Soft ambient backdrop glow */}
        <div className="pointer-events-none absolute inset-8 rounded-full bg-gradient-to-tr from-brand-600/20 via-brand-xblue/25 to-sky-400/20 blur-[64px] dark:from-brand-600/30 dark:via-brand-xblue/35 dark:to-sky-400/20" />

        <motion.svg
          viewBox="24 44 442 396"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10 h-full w-full overflow-visible drop-shadow-[0_24px_48px_rgba(15,23,41,0.16)] dark:drop-shadow-[0_28px_54px_rgba(0,0,0,0.55)]"
        >
          <defs>
            {/* 3D Monitor chassis & bezel gradients */}
            <linearGradient id={`${uid}-bezel`} x1="80" y1="60" x2="430" y2="340" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#263559" />
              <stop offset="50%" stopColor="#131D36" />
              <stop offset="100%" stopColor="#0B1120" />
            </linearGradient>

            <linearGradient id={`${uid}-rim`} x1="80" y1="60" x2="430" y2="340" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.55" />
              <stop offset="45%" stopColor="#3F6BFA" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.12" />
            </linearGradient>

            <linearGradient id={`${uid}-screen`} x1="96" y1="78" x2="412" y2="306" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0F1729" />
              <stop offset="100%" stopColor="#17223B" />
            </linearGradient>

            <linearGradient id={`${uid}-stand`} x1="260" y1="316" x2="260" y2="395" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1B2640" />
              <stop offset="60%" stopColor="#33415E" />
              <stop offset="100%" stopColor="#0F1729" />
            </linearGradient>

            {/* Electric X-Blue gradient */}
            <linearGradient id={`${uid}-xblue`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="50%" stopColor="#3F6BFA" />
              <stop offset="100%" stopColor="#1E3A9E" />
            </linearGradient>

            <linearGradient id={`${uid}-wave`} x1="168" y1="210" x2="392" y2="145" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3F6BFA" />
              <stop offset="60%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>

            <linearGradient id={`${uid}-wave-area`} x1="280" y1="145" x2="280" y2="232" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3F6BFA" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#3F6BFA" stopOpacity="0" />
            </linearGradient>

            <filter id={`${uid}-soft-shadow`} x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#0F1729" floodOpacity="0.28" />
            </filter>
          </defs>

          {/* Ground perspective shadow */}
          <ellipse cx="265" cy="408" rx="145" ry="18" fill="#0F1729" fillOpacity="0.16" />

          {/* === 1. MAIN 3D STUDIO MONITOR === */}
          <motion.g
            initial={prefersReduced ? false : { opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: CRAFTX_EASE }}
          >
            {/* Monitor Stand Base & Neck */}
            <path d="M236 318 H292 L302 384 H226 Z" fill={`url(#${uid}-stand)`} />
            <rect x="192" y="382" width="144" height="14" rx="7" fill="#1B2640" stroke="#60A5FA" strokeOpacity="0.3" strokeWidth="1" />
            <rect x="202" y="384" width="124" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.16" />

            {/* Monitor 3D Outer Shell */}
            <rect
              x="82"
              y="64"
              width="364"
              height="258"
              rx="20"
              fill={`url(#${uid}-bezel)`}
              stroke={`url(#${uid}-rim)`}
              strokeWidth="1.5"
            />

            {/* Monitor Screen Canvas */}
            <rect x="96" y="78" width="336" height="228" rx="12" fill={`url(#${uid}-screen)`} />

            {/* Subtle screen dot grid */}
            <g opacity="0.16">
              {[116, 148, 180, 212, 244, 276, 308, 340, 372, 404].map((x) =>
                [102, 134, 166, 198, 230, 262, 290].map((y) => (
                  <circle key={`${String(x)}-${String(y)}`} cx={x} cy={y} r="1" fill="#93C5FD" />
                )),
              )}
            </g>

            {/* Top Window Bar */}
            <rect x="108" y="90" width="312" height="24" rx="7" fill="#1E293B" fillOpacity="0.8" />
            <circle cx="122" cy="102" r="3.5" fill="#F87171" />
            <circle cx="134" cy="102" r="3.5" fill="#FBBF24" />
            <circle cx="146" cy="102" r="3.5" fill="#34D399" />
            <rect x="176" y="96" width="132" height="12" rx="6" fill="#0F1729" stroke="#334155" strokeWidth="0.8" />
            <rect x="352" y="96" width="58" height="12" rx="6" fill="#3F6BFA" fillOpacity="0.25" />
            <circle cx="362" cy="102" r="2.5" fill="#34D399" />
            <rect x="370" y="100" width="32" height="4" rx="2" fill="#93C5FD" />

            {/* Left Sidebar UI Nav */}
            <rect x="108" y="124" width="58" height="168" rx="8" fill="#1B2640" fillOpacity="0.8" stroke="#FFFFFF" strokeOpacity="0.06" />
            <rect x="118" y="136" width="38" height="8" rx="4" fill="#3F6BFA" />
            <rect x="118" y="154" width="32" height="6" rx="3" fill="#475569" />
            <rect x="118" y="168" width="38" height="6" rx="3" fill="#334155" />
            <rect x="118" y="182" width="28" height="6" rx="3" fill="#334155" />
            <rect x="118" y="196" width="35" height="6" rx="3" fill="#334155" />
            <rect x="118" y="258" width="38" height="22" rx="6" fill="#0F1729" stroke="#3F6BFA" strokeOpacity="0.35" />

            {/* Main Analytics / Product Architecture Panel */}
            <rect x="176" y="124" width="244" height="114" rx="10" fill="#151F36" stroke="#3F6BFA" strokeOpacity="0.24" />

            {/* Smooth Glowing Performance Curve */}
            <path
              d="M188 216 C216 212, 224 182, 254 184 C282 186, 294 156, 326 158 C354 160, 368 136, 404 136 L404 228 L188 228 Z"
              fill={`url(#${uid}-wave-area)`}
            />
            <motion.path
              d="M188 216 C216 212, 224 182, 254 184 C282 186, 294 156, 326 158 C354 160, 368 136, 404 136"
              stroke={`url(#${uid}-wave)`}
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
              pathLength={1}
              strokeDasharray="1"
              initial={prefersReduced ? false : { strokeDashoffset: 0.8, opacity: 0.4 }}
              animate={{ strokeDashoffset: 0, opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.25, ease: CRAFTX_EASE }}
            />
            {/* Highlight curve nodes */}
            <circle cx="254" cy="184" r="4.5" fill="#0F1729" stroke="#60A5FA" strokeWidth="2.2" />
            <circle cx="326" cy="158" r="4.5" fill="#0F1729" stroke="#60A5FA" strokeWidth="2.2" />
            <circle cx="404" cy="136" r="5" fill="#34D399" stroke="#0F1729" strokeWidth="2" />

            {/* CraftX Signature C+X Mark watermark inside screen top-left */}
            <g transform="translate(190, 136) scale(0.32)">
              <path
                d="M44 10C22.46 10 6 24.18 6 42C6 59.82 22.46 74 44 74C52.8 74 60.8 71.2 67.2 66.4L97.5 36.1L114 14H86.5L56.8 43.7C53.2 46.8 48.8 48.5 44 48.5C33.8 48.5 26 45.6 26 42C26 38.4 33.8 35.5 44 35.5C49.6 35.5 54.6 37.3 58.2 40.3L73.5 25C66 15.6 55.6 10 44 10Z"
                fill="#FFFFFF"
              />
              <path d="M84 48L108 74H79.5L69.5 62.5L84 48Z" fill="#3F6BFA" />
            </g>

            {/* Bottom Dual Feature Cards inside screen */}
            <rect x="176" y="246" width="116" height="46" rx="8" fill="#1B2640" stroke="#FFFFFF" strokeOpacity="0.07" />
            <rect x="188" y="257" width="38" height="6" rx="3" fill="#60A5FA" />
            <rect x="188" y="270" width="76" height="5" rx="2.5" fill="#475569" />
            <rect x="188" y="280" width="54" height="4" rx="2" fill="#334155" />

            <rect x="302" y="246" width="118" height="46" rx="8" fill="#1B2640" stroke="#FFFFFF" strokeOpacity="0.07" />
            <rect x="314" y="257" width="46" height="6" rx="3" fill="#34D399" />
            <rect x="314" y="270" width="84" height="5" rx="2.5" fill="#475569" />
            <rect x="314" y="280" width="60" height="4" rx="2" fill="#334155" />
          </motion.g>

          {/* === 2. FOREGROUND 3D SMARTPHONE === */}
          <motion.g
            initial={prefersReduced ? false : { opacity: 0, x: -16, y: 12 }}
            animate={
              prefersReduced
                ? { opacity: 1, x: 0, y: 0 }
                : { opacity: 1, x: 0, y: [0, -6, 0] }
            }
            transition={{
              opacity: { duration: 0.55, delay: 0.15, ease: CRAFTX_EASE },
              x: { duration: 0.55, delay: 0.15, ease: CRAFTX_EASE },
              y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 },
            }}
            filter={`url(#${uid}-soft-shadow)`}
          >
            {/* Phone Outer Shell */}
            <rect
              x="44"
              y="196"
              width="124"
              height="218"
              rx="22"
              fill="#0F1729"
              stroke="#60A5FA"
              strokeOpacity="0.45"
              strokeWidth="1.75"
            />
            {/* Phone Screen */}
            <rect x="52" y="206" width="108" height="198" rx="16" fill="#17233D" />
            {/* Notch */}
            <rect x="86" y="211" width="40" height="6" rx="3" fill="#0B1120" />

            {/* Mobile App Hero Card */}
            <rect x="62" y="228" width="88" height="54" rx="10" fill={`url(#${uid}-xblue)`} />
            <circle cx="76" cy="244" r="7" fill="#FFFFFF" fillOpacity="0.22" />
            <rect x="88" y="240" width="48" height="5" rx="2.5" fill="#FFFFFF" />
            <rect x="88" y="250" width="32" height="4" rx="2" fill="#DBEAFE" />
            <rect x="70" y="264" width="72" height="8" rx="4" fill="#0F1729" fillOpacity="0.28" />

            {/* Mobile App Task Rows */}
            <rect x="62" y="292" width="88" height="32" rx="8" fill="#1E2D4F" stroke="#FFFFFF" strokeOpacity="0.08" />
            <circle cx="75" cy="308" r="5.5" fill="#34D399" fillOpacity="0.2" />
            <circle cx="75" cy="308" r="2.5" fill="#34D399" />
            <rect x="86" y="303" width="48" height="4.5" rx="2" fill="#E2E8F0" />
            <rect x="86" y="312" width="30" height="3.5" rx="1.75" fill="#64748B" />

            <rect x="62" y="332" width="88" height="32" rx="8" fill="#1E2D4F" stroke="#FFFFFF" strokeOpacity="0.08" />
            <circle cx="75" cy="348" r="5.5" fill="#3F6BFA" fillOpacity="0.25" />
            <circle cx="75" cy="348" r="2.5" fill="#60A5FA" />
            <rect x="86" y="343" width="44" height="4.5" rx="2" fill="#E2E8F0" />
            <rect x="86" y="352" width="36" height="3.5" rx="1.75" fill="#64748B" />

            {/* Phone Bottom Bar */}
            <rect x="84" y="391" width="44" height="4" rx="2" fill="#64748B" />
          </motion.g>
        </motion.svg>
      </div>
    </TiltCard>
  );
}
