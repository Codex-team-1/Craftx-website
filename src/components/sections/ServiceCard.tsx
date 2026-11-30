import { useState } from 'react';
import { ArrowRight, Check, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  AnimatedGlobeIcon,
  AnimatedLayersIcon,
  AnimatedSmartphoneIcon,
  AnimatedSparklesIcon,
} from '@/components/icons/AnimatedIcons';
import { DuotoneIconBadge } from '@/components/icons/DuotoneIconBadge';
import {
  BrandingPaletteLottie,
  MobileDevLottie,
  UiUxPenLottie,
  WebLayoutLottie,
} from '@/components/lottie/LottieScenes';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { ServiceIconKey, ServiceItem, ServiceSlug } from '@/data/services';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

const SERVICE_ICONS: Record<ServiceIconKey, typeof AnimatedGlobeIcon> = {
  globe: AnimatedGlobeIcon,
  smartphone: AnimatedSmartphoneIcon,
  layers: AnimatedLayersIcon,
  sparkles: AnimatedSparklesIcon,
};

function ServiceLottieStage({ slug }: { slug: ServiceSlug }) {
  if (slug === 'web-development') {
    return <WebLayoutLottie className="h-36 w-full sm:h-40" />;
  }
  if (slug === 'mobile-apps') {
    return <MobileDevLottie className="h-36 w-full sm:h-40" />;
  }
  if (slug === 'ui-ux-design') {
    return <UiUxPenLottie className="h-36 w-full sm:h-40" />;
  }
  return <BrandingPaletteLottie className="h-36 w-full sm:h-40" />;
}

export interface ServiceCardProps {
  service: ServiceItem;
  className?: string;
}

/**
 * Clean, easy-to-read 2-zone Service Feature Card pairing scannable bullet points
 * and animated duotone icon with a live IconScout-inspired Lottie animation stage.
 */
export function ServiceCard({ service, className }: ServiceCardProps) {
  const { t } = useTranslation();
  const [hovered, setHovered] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const Icon = SERVICE_ICONS[service.icon];

  const title = t(`services.items.${service.slug}.title`);
  const headline = t(`services.items.${service.slug}.headline`);
  const overview = t(`services.items.${service.slug}.overview`);
  const idealFor = t(`services.items.${service.slug}.idealFor`);
  const deliverables = t(`services.items.${service.slug}.deliverables`, {
    returnObjects: true,
  }) as string[];

  return (
    <>
      <SpotlightCard
        cutCorner
        onMouseEnter={() => {
          setHovered(true);
        }}
        onMouseLeave={() => {
          setHovered(false);
        }}
        className={cn(
          'h-full hover:-translate-y-0.5 hover:shadow-raised',
          className,
        )}
      >
        <div className="grid h-full grid-cols-1 items-stretch sm:grid-cols-12">
          {/* Copy & Quick-Scan Bullets */}
          <div className="flex flex-col justify-between sm:col-span-7">
            <div>
              <CardHeader className="gap-3.5 pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <DuotoneIconBadge size="md">
                      <Icon size={22} hovered={hovered} />
                    </DuotoneIconBadge>
                    <span className="font-mono text-caption font-bold text-fg-subtle">
                      {service.number}
                    </span>
                  </div>
                  <Badge variant="outline" className="font-mono text-[11px]">
                    <Clock className="h-3 w-3 text-accent-text" aria-hidden="true" />
                    <span>
                      {service.timelineWeeks} {t('common.weeks')}
                    </span>
                  </Badge>
                </div>
                <CardTitle className="text-h3">{title}</CardTitle>
              </CardHeader>

              <CardContent className="flex flex-col gap-3.5 pb-4">
                <p className="text-small text-fg-muted leading-relaxed">
                  {t(`services.items.${service.slug}.shortDescription`)}
                </p>

                <ul className="flex flex-col gap-2 border-t border-border/70 pt-3">
                  {deliverables.slice(0, 2).map((item) => (
                    <li key={item} className="flex items-start gap-2 text-caption font-medium text-fg">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text"
                        strokeWidth={2.4}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </div>

            <CardFooter className="pt-1">
              <button
                type="button"
                onClick={() => {
                  setModalOpen(true);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] py-2 text-small font-semibold text-accent-text transition-colors hover:text-accent-hover active:opacity-80 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40"
              >
                <span>{t('common.learnMore')}</span>
                <ArrowRight
                  className="h-4 w-4 rtl-flip transition-transform duration-fast group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </CardFooter>
          </div>

          {/* Live Lottie Animation Stage */}
          <div className="flex items-center justify-center border-t border-border/70 bg-bg-subtle/60 p-4 sm:col-span-5 sm:border-s sm:border-t-0">
            <ServiceLottieStage slug={service.slug} />
          </div>
        </div>
      </SpotlightCard>

      {/* In-page Service Detail Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <div className="mb-2 flex items-center gap-2.5">
              <Badge variant="accent">
                {service.number} · {title}
              </Badge>
              <Badge variant="outline" className="font-mono text-[11px]">
                <Clock className="h-3 w-3" aria-hidden="true" />
                <span>
                  {service.timelineWeeks} {t('common.weeks')}
                </span>
              </Badge>
            </div>
            <DialogTitle className="text-h2">{headline}</DialogTitle>
            <DialogDescription className="pt-1 text-body leading-relaxed">
              {overview}
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-5 py-2">
            <div>
              <h4 className="mb-3 font-heading text-small font-bold text-fg">
                {t('services.deliverablesTitle')}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-small text-fg">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-control border border-border bg-bg-subtle p-4">
              <p className="text-caption font-semibold text-accent-text">
                {t('services.idealForTitle')}
              </p>
              <p className="mt-1 text-small text-fg-muted leading-relaxed">{idealFor}</p>
            </div>
          </div>

          <DialogFooter className="pt-2">
            <Button asChild size="lg" variant="primary">
              <Link
                to={`/contact?service=${service.slug}`}
                onClick={() => {
                  setModalOpen(false);
                  trackEvent('cta_click', { location: 'service_modal', service: service.slug });
                }}
              >
                <span>{t('common.startProject')}</span>
                <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
              </Link>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
