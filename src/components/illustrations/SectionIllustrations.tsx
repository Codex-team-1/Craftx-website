import { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CRAFTX_EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';

/**
 * Why CraftX Section Hero Illustration
 * Modeled after IconScout "Free Innovation Technology Illustration" (1751390)
 * & "Web Development Illustration" (15191784), showcasing CraftX's engineering + trilingual UI craft
 * without any individual team member names or bios.
 */
export function WhyCraftxIllustration({ className }: { className?: string }) {
  const uid = useId();
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <div dir="ltr" aria-hidden="true" className={cn('relative mx-auto w-full max-w-[500px] select-none', className)}>
      <div className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-brand-600/20 via-brand-xblue/25 to-sky-400/20 blur-[60px]" />

      <svg viewBox="0 0 460 340" fill="none" className="relative z-10 h-full w-full overflow-visible">
        <defs>
          <linearGradient id={`${uid}-panel`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1B2640" />
            <stop offset="100%" stopColor="#0F1729" />
          </linearGradient>
          <linearGradient id={`${uid}-accent`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#2A4FD6" />
          </linearGradient>
        </defs>

        {/* Isometric Platform Base */}
        <ellipse cx="230" cy="296" rx="164" ry="20" fill="#0F1729" fillOpacity="0.14" />
        <path
          d="M84 268 L230 220 L376 268 L230 314 Z"
          fill={`url(#${uid}-panel)`}
          stroke="#3F6BFA"
          strokeOpacity="0.38"
          strokeWidth="1.5"
        />

        {/* Holographic Studio Workspace Screen */}
        <motion.g
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: CRAFTX_EASE }}
        >
          <rect
            x="92"
            y="44"
            width="276"
            height="182"
            rx="18"
            fill={`url(#${uid}-panel)`}
            stroke="#60A5FA"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
          {/* Top header strip */}
          <rect x="108" y="60" width="244" height="22" rx="7" fill="#0B1120" fillOpacity="0.7" />
          <circle cx="122" cy="71" r="3.2" fill="#F87171" />
          <circle cx="133" cy="71" r="3.2" fill="#FBBF24" />
          <circle cx="144" cy="71" r="3.2" fill="#34D399" />
          <rect x="282" y="65" width="60" height="12" rx="6" fill="#3F6BFA" fillOpacity="0.28" />

          {/* Rising Analytics Bars (Innovation Illustration inspired) */}
          <rect x="110" y="96" width="136" height="114" rx="12" fill="#131E38" stroke="#FFFFFF" strokeOpacity="0.08" />
          {[
            { x: 126, h: 36, color: '#3F6BFA', delay: 0 },
            { x: 150, h: 56, color: '#60A5FA', delay: 0.1 },
            { x: 174, h: 44, color: '#3F6BFA', delay: 0.2 },
            { x: 198, h: 74, color: '#34D399', delay: 0.3 },
            { x: 222, h: 64, color: '#60A5FA', delay: 0.4 },
          ].map((bar) => (
            <motion.rect
              key={String(bar.x)}
              x={bar.x}
              y={192 - bar.h}
              width="14"
              height={bar.h}
              rx="5"
              fill={bar.color}
              animate={prefersReduced ? undefined : { scaleY: [0.82, 1, 0.82] }}
              transition={{ duration: 3.2, repeat: Infinity, delay: bar.delay, ease: 'easeInOut' }}
              style={{ transformOrigin: `${String(bar.x + 7)}px 192px` }}
            />
          ))}

          {/* Right Multilingual & Architecture Module */}
          <rect x="258" y="96" width="94" height="52" rx="10" fill="#131E38" stroke="#3F6BFA" strokeOpacity="0.35" />
          <rect x="270" y="108" width="38" height="7" rx="3.5" fill="#60A5FA" />
          <rect x="270" y="122" width="66" height="5" rx="2.5" fill="#94A3B8" fillOpacity="0.6" />
          <rect x="270" y="132" width="48" height="5" rx="2.5" fill="#64748B" fillOpacity="0.6" />

          {/* CraftX Geometric Curve Badge */}
          <rect x="258" y="158" width="94" height="52" rx="10" fill={`url(#${uid}-accent)`} />
          <path d="M274 192 C292 172, 314 198, 336 174" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="336" cy="174" r="4" fill="#34D399" stroke="#FFFFFF" strokeWidth="1.5" />
        </motion.g>

        {/* Floating Multilingual RTL/LTR Chip (Top Left) */}
        <motion.g
          animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="26" y="72" width="92" height="44" rx="12" className="fill-surface stroke-border" strokeWidth="1.5" />
          <circle cx="46" cy="94" r="10" fill="#3F6BFA" fillOpacity="0.16" />
          <path d="M46 88 V100 M40 94 H52" stroke="#3F6BFA" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="62" y="87" width="44" height="5.5" rx="2.5" className="fill-fg" />
          <rect x="62" y="97" width="32" height="4" rx="2" className="fill-accent-text" />
        </motion.g>

        {/* Floating Harmony / Unity Emblem (Bottom Right, Teamwork Lottie 3946278 inspired) */}
        <motion.g
          animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        >
          <rect x="342" y="196" width="92" height="54" rx="12" fill="#0F1729" stroke="#60A5FA" strokeOpacity="0.55" strokeWidth="1.4" />
          <circle cx="372" cy="223" r="12" fill="#3F6BFA" fillOpacity="0.3" stroke="#60A5FA" strokeWidth="1.5" />
          <circle cx="388" cy="223" r="12" fill="#60A5FA" fillOpacity="0.28" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.5" />
          <circle cx="404" cy="223" r="12" fill="#34D399" fillOpacity="0.25" stroke="#34D399" strokeWidth="1.5" />
        </motion.g>
      </svg>
    </div>
  );
}
