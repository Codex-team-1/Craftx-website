import { ArrowRight, Globe, Layers, Smartphone, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { ServiceIconKey, ServiceItem } from '@/data/services';
import { cn } from '@/lib/utils';

const SERVICE_ICONS: Record<ServiceIconKey, typeof Globe> = {
  globe: Globe,
  smartphone: Smartphone,
  layers: Layers,
  sparkles: Sparkles,
};

export interface ServiceCardProps {
  service: ServiceItem;
  className?: string;
}

export function ServiceCard({ service, className }: ServiceCardProps) {
  const { t } = useTranslation();
  const Icon = SERVICE_ICONS[service.icon];

  return (
    <Card
      cutCorner
      className={cn(
        'group flex h-full flex-col justify-between hover:-translate-y-0.5 hover:border-ink-400/70 hover:shadow-raised',
        className,
      )}
    >
      <div>
        <CardHeader className="gap-4">
          <div className="flex items-center justify-between">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-control bg-accent-soft text-accent-text">
              <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <span className="font-heading text-caption font-bold text-fg-subtle">
              {service.number}
            </span>
          </div>
          <CardTitle>{t(`services.items.${service.slug}.title`)}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-small text-fg-muted leading-relaxed">
            {t(`services.items.${service.slug}.shortDescription`)}
          </p>
        </CardContent>
      </div>

      <CardFooter>
        <Link
          to={`/services/${service.slug}`}
          className="inline-flex items-center gap-2 text-small font-semibold text-accent-text transition-colors hover:text-accent-hover focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40 rounded-[6px]"
        >
          <span>{t('common.learnMore')}</span>
          <ArrowRight
            className="h-4 w-4 rtl-flip transition-transform duration-fast group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </CardFooter>
    </Card>
  );
}
