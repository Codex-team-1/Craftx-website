import { ArrowRight, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { PricingTier } from '@/data/team';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export interface PricingCardProps {
  tier: PricingTier;
  className?: string;
}

export function PricingCard({ tier, className }: PricingCardProps) {
  const { t } = useTranslation();
  const features = t(`pricing.tiers.${tier.id}.features`, { returnObjects: true }) as string[];
  const badgeKey = `pricing.tiers.${tier.id}.badge`;
  const hasBadge = tier.highlighted === true;

  return (
    <Card
      cutCorner
      raised={tier.highlighted}
      className={cn(
        'flex h-full flex-col justify-between',
        tier.highlighted ? 'border-accent ring-1 ring-accent/20' : '',
        className,
      )}
    >
      <div>
        <CardHeader className="gap-3">
          <div className="flex items-center justify-between gap-2">
            <CardTitle>{t(`pricing.tiers.${tier.id}.name`)}</CardTitle>
            {hasBadge && <Badge variant="accent">{t(badgeKey)}</Badge>}
          </div>
          <CardDescription className="min-h-[44px]">
            {t(`pricing.tiers.${tier.id}.description`)}
          </CardDescription>

          <div className="pt-3 border-t border-border">
            <p className="text-caption font-medium text-fg-muted">{t('common.startingFrom')}</p>
            <p className="mt-1 flex items-baseline gap-1.5 font-heading text-h1 text-fg">
              <span dir="ltr">{tier.priceDzd}</span>
              <span className="text-small font-semibold text-fg-muted">{t('common.dzd')}</span>
            </p>
          </div>
        </CardHeader>

        <CardContent>
          <ul className="flex flex-col gap-3">
            {features.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-small text-fg-muted">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </div>

      <CardFooter className="pt-2">
        <Button
          asChild
          variant={tier.highlighted ? 'primary' : 'outline'}
          className="w-full"
        >
          <Link
            to={`/contact?package=${tier.id}`}
            onClick={() => {
              trackEvent('cta_click', { location: 'pricing_card', tier: tier.id });
            }}
          >
            <span>{t('common.requestQuote')}</span>
            <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
