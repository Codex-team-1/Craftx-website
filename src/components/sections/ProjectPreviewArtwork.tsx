import { CheckCircle2, LayoutGrid, Package, ShoppingBag, Smartphone, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ProjectPreviewArtworkProps {
  slug: string;
  variant?: 'cover' | 'screen-1' | 'screen-2';
  className?: string;
}

/**
 * Tailored UI & brand preview artwork rendered for portfolio projects until
 * custom screenshots are placed in public/assets/projects/.
 */
export function ProjectPreviewArtwork({
  slug,
  variant = 'cover',
  className,
}: ProjectPreviewArtworkProps) {
  if (slug === 'maibi') {
    return (
      <div
        className={cn(
          'relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-ink-50 via-white to-brand-50 p-5 text-ink-950 dark:from-ink-950 dark:via-ink-800 dark:to-ink-950 dark:text-white',
          className,
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <img
            src="/assets/clients/maibi.png"
            alt=""
            className="h-6 w-auto object-contain"
          />
          <span className="rounded-full bg-brand-600/10 px-2.5 py-0.5 text-[11px] font-semibold text-brand-600 dark:bg-brand-xblue/20 dark:text-brand-100">
            {variant === 'cover' ? 'Storefront' : variant === 'screen-1' ? 'Catalog' : '3-Step Checkout'}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2.5">
          <div className="col-span-2 rounded-[10px] border border-ink-200/80 bg-white p-3 shadow-sm dark:border-ink-600/40 dark:bg-ink-800">
            <div className="flex items-center justify-between">
              <span className="h-2.5 w-20 rounded-full bg-ink-200 dark:bg-ink-600" />
              <ShoppingBag className="h-4 w-4 text-brand-600 dark:text-brand-xblue" aria-hidden="true" />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="h-14 rounded-[8px] bg-ink-100 dark:bg-ink-950/60" />
              <div className="h-14 rounded-[8px] bg-brand-50 dark:bg-ink-950/60" />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[10px] border border-ink-200/80 bg-ink-950 p-3 text-white dark:border-ink-600/40">
            <span className="text-[10px] text-ink-400">LCP</span>
            <span className="font-heading text-lg font-bold text-white" dir="ltr">
              1.2s
            </span>
            <span className="h-1.5 w-full rounded-full bg-brand-xblue" />
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'foda') {
    return (
      <div
        className={cn(
          'relative flex h-full w-full items-center justify-between gap-4 overflow-hidden bg-ink-950 p-5 text-white',
          className,
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -end-10 h-36 w-48 -rotate-12 bg-brand-xblue/25"
        />

        <div className="relative z-10 flex flex-col gap-3">
          <img
            src="/assets/clients/foda.png"
            alt=""
            className="h-5 w-auto object-contain self-start"
          />
          <p className="max-w-[160px] font-heading text-small font-bold text-white">
            {variant === 'cover'
              ? 'iOS & Android Delivery Flow'
              : variant === 'screen-1'
                ? 'Live Courier Tracking'
                : 'Instant Dispatch'}
          </p>
          <div className="flex items-center gap-1.5 text-[11px] text-ink-200">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span>45s avg order</span>
          </div>
        </div>

        {/* Phone frame */}
        <div className="relative z-10 flex h-full w-32 shrink-0 flex-col justify-between rounded-[18px] border border-ink-600/60 bg-ink-800 p-3 shadow-raised">
          <div className="mx-auto h-1 w-8 rounded-full bg-ink-600" />
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 rounded-[8px] bg-ink-950/80 p-2">
              <Smartphone className="h-3.5 w-3.5 text-brand-xblue" aria-hidden="true" />
              <span className="h-2 w-12 rounded-full bg-ink-400/50" />
            </div>
            <div className="flex items-center gap-1.5 rounded-[8px] bg-brand-600 p-2">
              <Package className="h-3.5 w-3.5 text-white" aria-hidden="true" />
              <span className="h-2 w-10 rounded-full bg-white/80" />
            </div>
          </div>
          <div className="h-2 w-full rounded-full bg-ink-950/60" />
        </div>
      </div>
    );
  }

  if (slug === 'nawat') {
    return (
      <div
        className={cn(
          'relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-brand-50 to-ink-100 p-5 text-ink-950 dark:from-ink-800 dark:to-ink-950 dark:text-white',
          className,
        )}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] bg-brand-600 text-white">
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="font-heading text-small font-bold">NAWAT · نواة</span>
          </div>
          <span className="text-[11px] font-medium text-fg-muted">AR / FR / EN</span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-[8px] border border-border bg-surface p-2.5">
            <TrendingUp className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
            <div className="mt-2 h-2 w-12 rounded-full bg-surface-muted" />
            <div className="mt-1.5 h-3 w-8 rounded-full bg-accent-soft" />
          </div>
          <div className="col-span-2 rounded-[8px] border border-border bg-surface p-2.5 flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <span className="h-2 w-16 rounded-full bg-surface-muted" />
              <span className="h-2 w-8 rounded-full bg-accent-soft" />
            </div>
            <div className="mt-3 flex items-end gap-1.5 h-10">
              <span className="w-1/5 rounded-t bg-accent-soft h-1/2" />
              <span className="w-1/5 rounded-t bg-accent-soft h-3/4" />
              <span className="w-1/5 rounded-t bg-accent h-full" />
              <span className="w-1/5 rounded-t bg-accent-soft h-2/3" />
              <span className="w-1/5 rounded-t bg-ink-950 dark:bg-ink-200 h-5/6" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Tayba concept branding & packaging preview
  return (
    <div
      className={cn(
        'relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-ink-100 to-ink-200 p-5 text-ink-950 dark:from-ink-800 dark:to-ink-950 dark:text-white',
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <span className="font-heading text-caption font-bold uppercase tracking-wider text-fg-muted">
          {variant === 'cover' ? 'Brand Identity' : variant === 'screen-1' ? 'Typography' : 'Packaging'}
        </span>
        <div className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-full bg-ink-950 dark:bg-white" />
          <span className="h-3 w-3 rounded-full bg-emerald-700" />
          <span className="h-3 w-3 rounded-full bg-amber-600" />
        </div>
      </div>

      <div className="my-auto flex items-center justify-between rounded-control border border-border bg-surface px-5 py-4">
        <div className="flex flex-col">
          <span className="font-heading text-h2 font-bold tracking-tight text-fg">TAYBA</span>
          <span className="text-caption text-fg-muted" dir="rtl" lang="ar">
            طيبة · جودة طبيعية
          </span>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-700/15 font-heading text-body font-bold text-emerald-800 dark:text-emerald-300">
          ط
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-fg-muted">
        <span>Logo · Label · System</span>
        <span>2024</span>
      </div>
    </div>
  );
}
