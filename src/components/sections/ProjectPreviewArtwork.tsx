import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, LayoutGrid, Package, ShoppingBag, Smartphone, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ProjectPreviewArtworkProps {
  slug: string;
  variant?: 'cover' | 'screen-1' | 'screen-2';
  className?: string;
}

/**
 * IconScout-inspired animated vector illustrations for each CraftX portfolio case study.
 * - Maibi: Online Shopping Storefront illustration (3901020 inspired)
 * - Foda: Track Your Order & Delivery animation (5751385 & 7114637 inspired)
 * - Nawat: Mobile Analytics Dashboard & Growth illustration (15191845 & 4497645 inspired)
 * - Tayba: Packaging & Bilingual Brand Identity illustration (3357621 inspired)
 */
export function ProjectPreviewArtwork({
  slug,
  variant = 'cover',
  className,
}: ProjectPreviewArtworkProps) {
  const prefersReduced = useReducedMotion() ?? false;

  if (slug === 'maibi') {
    return (
      <div
        dir="ltr"
        className={cn(
          'relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-ink-50 via-white to-brand-50 p-5 text-ink-950 dark:from-ink-950 dark:via-ink-800 dark:to-ink-950 dark:text-white',
          className,
        )}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 cx-dot-matrix opacity-45" />

        <div className="relative z-10 flex items-center justify-between gap-2">
          <img
            src="/assets/clients/maibi.png"
            alt=""
            width={120}
            height={24}
            loading="lazy"
            decoding="async"
            className="h-6 w-auto object-contain"
          />
          <span className="rounded-full border border-brand-600/20 bg-brand-600/10 px-2.5 py-0.5 text-[11px] font-semibold text-brand-600 dark:border-brand-xblue/30 dark:bg-brand-xblue/20 dark:text-brand-100">
            {variant === 'cover' ? 'Storefront' : variant === 'screen-1' ? 'Catalog' : '3-Step Checkout'}
          </span>
        </div>

        {/* Storefront Awning & Floating Shopping Bag Scene */}
        <div className="relative z-10 mt-3 grid grid-cols-12 items-end gap-3">
          <div className="col-span-8 rounded-[12px] border border-ink-200/80 bg-white/95 p-3 shadow-sm dark:border-ink-600/40 dark:bg-ink-800/95">
            {/* Boutique Awning Stripes */}
            <div className="mb-2.5 flex h-3.5 overflow-hidden rounded-t-[6px]">
              <span className="flex-1 bg-brand-600" />
              <span className="flex-1 bg-brand-100 dark:bg-ink-600" />
              <span className="flex-1 bg-brand-600" />
              <span className="flex-1 bg-brand-100 dark:bg-ink-600" />
              <span className="flex-1 bg-brand-600" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex h-14 flex-col justify-between rounded-[8px] border border-ink-100 bg-ink-50 p-2 dark:border-ink-800 dark:bg-ink-950/60">
                <span className="h-2 w-10 rounded-full bg-brand-xblue/40" />
                <span className="h-2 w-14 rounded-full bg-ink-200 dark:bg-ink-600" />
              </div>
              <div className="flex h-14 flex-col justify-between rounded-[8px] border border-brand-100 bg-brand-50 p-2 dark:border-brand-800/40 dark:bg-ink-950/60">
                <span className="h-2 w-8 rounded-full bg-brand-600/50" />
                <span className="h-2 w-12 rounded-full bg-brand-100 dark:bg-ink-600" />
              </div>
            </div>
          </div>

          <motion.div
            animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="col-span-4 flex flex-col justify-between rounded-[12px] border border-ink-800 bg-ink-950 p-3 text-white shadow-raised"
          >
            <div className="flex items-center justify-between">
              <ShoppingBag className="h-4 w-4 text-brand-xblue" aria-hidden="true" />
              <span className="font-mono text-[10px] text-emerald-400">LCP</span>
            </div>
            <span className="mt-2 font-heading text-lg font-bold text-white" dir="ltr">
              1.2s
            </span>
            <span className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink-800">
              <span className="block h-full w-4/5 rounded-full bg-brand-xblue transition-all duration-slow group-hover:w-full" />
            </span>
          </motion.div>
        </div>
      </div>
    );
  }

  if (slug === 'foda') {
    return (
      <div
        dir="ltr"
        className={cn(
          'relative flex h-full w-full items-center justify-between gap-4 overflow-hidden bg-ink-950 p-5 text-white',
          className,
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -end-10 h-40 w-52 -rotate-12 bg-brand-xblue/25 blur-sm transition-transform duration-slow group-hover:scale-110"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 cx-dot-matrix opacity-25" />

        <div className="relative z-10 flex flex-col gap-3">
          <img
            src="/assets/clients/foda.png"
            alt=""
            width={100}
            height={20}
            loading="lazy"
            decoding="async"
            className="h-5 w-auto self-start object-contain"
          />
          <p className="max-w-[165px] font-heading text-small font-bold text-white">
            {variant === 'cover'
              ? 'iOS & Android Delivery Flow'
              : variant === 'screen-1'
                ? 'Live Courier Tracking'
                : 'Instant Dispatch'}
          </p>
          <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span>45s avg order</span>
          </div>
        </div>

        {/* Floating Phone + Descending Parcel Illustration */}
        <div className="relative z-10 flex items-center">
          <motion.div
            animate={prefersReduced ? undefined : { y: [-5, 2, -5] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="me-[-14px] z-20 flex h-11 w-11 items-center justify-center rounded-[12px] border border-brand-xblue/50 bg-brand-600 text-white shadow-raised"
          >
            <Package className="h-5 w-5" aria-hidden="true" />
          </motion.div>

          <div className="flex h-36 w-28 shrink-0 flex-col justify-between rounded-[18px] border border-ink-600/60 bg-ink-800/95 p-3 shadow-raised transition-transform duration-base ease-craft group-hover:-translate-y-1">
            <div className="mx-auto h-1 w-8 rounded-full bg-ink-600" />
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 rounded-[8px] border border-white/10 bg-ink-950/80 p-2">
                <Smartphone className="h-3.5 w-3.5 text-brand-xblue" aria-hidden="true" />
                <span className="h-2 w-10 rounded-full bg-ink-400/50" />
              </div>
              <div className="flex items-center gap-1.5 rounded-[8px] bg-gradient-to-r from-brand-600 to-brand-xblue p-2 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                <span className="h-2 w-10 rounded-full bg-white/85" />
              </div>
            </div>
            <div className="h-1.5 w-full rounded-full bg-ink-950/60" />
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'nawat') {
    return (
      <div
        dir="ltr"
        className={cn(
          'relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-brand-50 to-ink-100 p-5 text-ink-950 dark:from-ink-800 dark:to-ink-950 dark:text-white',
          className,
        )}
      >
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] bg-brand-600 text-white shadow-sm">
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="font-heading text-small font-bold">NAWAT · نواة</span>
          </div>
          <span className="rounded-full border border-border bg-surface/80 px-2 py-0.5 font-mono text-[10px] font-medium text-fg-muted">
            AR / FR / EN
          </span>
        </div>

        {/* Analytics Dashboard & Donut + Bar Illustration */}
        <div className="relative z-10 mt-3 grid grid-cols-12 gap-2.5">
          <div className="col-span-4 flex flex-col items-center justify-center rounded-[10px] border border-border bg-surface/95 p-2.5 shadow-sm">
            <svg viewBox="0 0 44 44" className="h-11 w-11 -rotate-90">
              <circle cx="22" cy="22" r="16" strokeWidth="5" fill="none" className="stroke-surface-muted" />
              <motion.circle
                cx="22"
                cy="22"
                r="16"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
                stroke="#3F6BFA"
                strokeDasharray="100"
                animate={prefersReduced ? { strokeDashoffset: 28 } : { strokeDashoffset: [48, 22, 48] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </svg>
            <span className="mt-1 font-mono text-[10px] font-semibold text-accent-text">+78%</span>
          </div>

          <div className="col-span-8 flex flex-col justify-between rounded-[10px] border border-border bg-surface/95 p-3 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="h-2 w-16 rounded-full bg-surface-muted" />
              <span className="h-2 w-8 rounded-full bg-accent-soft" />
            </div>
            <div className="mt-3 flex h-12 items-end gap-1.5">
              {[48, 72, 96, 64, 88].map((height, idx) => (
                <motion.span
                  key={String(idx)}
                  animate={prefersReduced ? undefined : { scaleY: [0.85, 1, 0.85] }}
                  transition={{ duration: 2.8, repeat: Infinity, delay: idx * 0.15, ease: 'easeInOut' }}
                  style={{ height: `${String(height)}%`, transformOrigin: 'bottom' }}
                  className={cn(
                    'w-1/5 rounded-t',
                    idx === 2 ? 'bg-brand-xblue' : idx === 4 ? 'bg-ink-950 dark:bg-ink-200' : 'bg-accent-soft',
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Tayba Packaging & Bilingual Brand Illustration
  return (
    <div
      dir="ltr"
      className={cn(
        'relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-ink-100 to-ink-200 p-5 text-ink-950 dark:from-ink-800 dark:to-ink-950 dark:text-white',
        className,
      )}
    >
      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-heading text-caption font-bold uppercase tracking-wider text-fg-muted">
          <Sparkles className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
          <span>
            {variant === 'cover' ? 'Brand & Packaging' : variant === 'screen-1' ? 'Typography' : 'Packaging'}
          </span>
        </span>
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-ink-950 ring-1 ring-white/30 dark:bg-white" />
          <span className="h-3 w-3 rounded-full bg-emerald-700" />
          <span className="h-3 w-3 rounded-full bg-amber-600" />
        </div>
      </div>

      <motion.div
        animate={prefersReduced ? undefined : { y: [0, -3, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 my-auto flex items-center justify-between rounded-control border border-border bg-surface/95 px-5 py-4 shadow-sm"
      >
        <div className="flex flex-col">
          <span className="font-heading text-h2 font-bold tracking-tight text-fg">TAYBA</span>
          <span className="text-caption text-fg-muted" dir="rtl" lang="ar">
            طيبة · جودة طبيعية
          </span>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-control border border-emerald-700/20 bg-emerald-700/15 font-heading text-body font-bold text-emerald-800 dark:text-emerald-300">
          ط
        </div>
      </motion.div>

      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-fg-muted">
        <span>Logo · Label · Box Kit</span>
        <span>2024</span>
      </div>
    </div>
  );
}
