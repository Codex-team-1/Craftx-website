import { useMemo, useState } from 'react';
import { ArrowRight, Calculator } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

type EstimatorServiceKey = 'web-development' | 'mobile-apps' | 'ui-ux-design' | 'branding';
type LanguageTier = '1' | '2' | '3';

interface ServiceRate {
  key: EstimatorServiceKey;
  priceDzd: number;
  minWeeks: number;
  maxWeeks: number;
}

const SERVICE_RATES: readonly ServiceRate[] = [
  { key: 'web-development', priceDzd: 120000, minWeeks: 3, maxWeeks: 5 },
  { key: 'mobile-apps', priceDzd: 280000, minWeeks: 6, maxWeeks: 9 },
  { key: 'ui-ux-design', priceDzd: 85000, minWeeks: 2, maxWeeks: 3 },
  { key: 'branding', priceDzd: 65000, minWeeks: 2, maxWeeks: 3 },
] as const;

const LANGUAGE_MULTIPLIER: Record<LanguageTier, { addDzd: number; addWeeks: number }> = {
  '1': { addDzd: 0, addWeeks: 0 },
  '2': { addDzd: 25000, addWeeks: 1 },
  '3': { addDzd: 45000, addWeeks: 1 },
};

const MAINTENANCE_FEE_DZD = 25000;

function formatDzd(amount: number): string {
  return new Intl.NumberFormat('en-US').format(amount);
}

/**
 * Interactive Scope & Investment Estimator inspired by CraftX Proposal pages 7 & 14.
 */
export function ScopeEstimator() {
  const { t } = useTranslation();
  const [selectedServices, setSelectedServices] = useState<EstimatorServiceKey[]>([
    'ui-ux-design',
    'web-development',
  ]);
  const [languages, setLanguages] = useState<LanguageTier>('2');
  const [includeSupport, setIncludeSupport] = useState(false);

  const toggleService = (key: EstimatorServiceKey) => {
    setSelectedServices((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key],
    );
  };

  const estimate = useMemo(() => {
    if (selectedServices.length === 0) {
      return null;
    }

    const baseSum = SERVICE_RATES.filter((s) => selectedServices.includes(s.key)).reduce(
      (acc, item) => ({
        price: acc.price + item.priceDzd,
        minWeeks: acc.minWeeks + item.minWeeks,
        maxWeeks: acc.maxWeeks + item.maxWeeks,
      }),
      { price: 0, minWeeks: 0, maxWeeks: 0 },
    );

    // Overlap discount when combining multiple disciplines under one CraftX sprint
    const bundleDiscount = selectedServices.length >= 2 ? 0.9 : 1;
    const weekOverlap = selectedServices.length >= 2 ? 1 : 0;

    const langExtra = LANGUAGE_MULTIPLIER[languages];
    const totalDzd =
      Math.round((baseSum.price * bundleDiscount) / 5000) * 5000 +
      langExtra.addDzd +
      (includeSupport ? MAINTENANCE_FEE_DZD : 0);

    const minWeeks = Math.max(2, baseSum.minWeeks - weekOverlap + langExtra.addWeeks);
    const maxWeeks = Math.max(minWeeks + 1, baseSum.maxWeeks - weekOverlap + langExtra.addWeeks);

    const budgetParam =
      totalDzd < 150000 ? 'starter' : totalDzd < 300000 ? 'business' : 'custom';

    const serviceParam =
      selectedServices.length > 1
        ? 'full'
        : selectedServices[0] === 'web-development'
          ? 'web'
          : selectedServices[0] === 'mobile-apps'
            ? 'mobile'
            : selectedServices[0] === 'ui-ux-design'
              ? 'uiux'
              : 'branding';

    const summaryText = `${t('pricing.estimator.briefPrefix')} ${selectedServices
      .map((s) => t(`services.items.${s}.title`))
      .join(' + ')} (${languages}L) — ~${formatDzd(totalDzd)} DZD / ${String(minWeeks)}–${String(maxWeeks)} ${t('common.weeks')}.`;

    return {
      totalDzd,
      minWeeks,
      maxWeeks,
      budgetParam,
      serviceParam,
      summaryText,
    };
  }, [includeSupport, languages, selectedServices, t]);

  return (
    <Card cutCorner className="mt-10 p-6 sm:p-8 lg:p-10">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Controls */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          <div className="flex flex-col gap-2">
            <Badge variant="accent" className="w-fit">
              <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('pricing.estimator.eyebrow')}</span>
            </Badge>
            <h3 className="font-heading text-h2 text-fg">{t('pricing.estimator.title')}</h3>
            <p className="text-small text-fg-muted">{t('pricing.estimator.subtitle')}</p>
          </div>

          {/* 1. Services checklist */}
          <div className="flex flex-col gap-3">
            <p className="text-small font-semibold text-fg">
              {t('pricing.estimator.servicesLabel')}
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SERVICE_RATES.map((item) => {
                const isChecked = selectedServices.includes(item.key);
                const checkboxId = `est-${item.key}`;
                return (
                  <label
                    key={item.key}
                    htmlFor={checkboxId}
                    className={cn(
                      'flex cursor-pointer items-center justify-between gap-3 rounded-control border p-3.5 transition-colors duration-fast ease-craft',
                      isChecked
                        ? 'border-accent bg-accent-soft/60'
                        : 'border-border bg-bg-subtle hover:border-ink-400/70',
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Checkbox
                        id={checkboxId}
                        checked={isChecked}
                        onCheckedChange={() => {
                          toggleService(item.key);
                        }}
                      />
                      <span className="text-small font-medium text-fg">
                        {t(`services.items.${item.key}.title`)}
                      </span>
                    </div>
                    <span className="text-caption font-semibold text-fg-muted" dir="ltr">
                      {formatDzd(item.priceDzd)}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* 2. Language coverage */}
          <div className="flex flex-col gap-3">
            <p className="text-small font-semibold text-fg">
              {t('pricing.estimator.languagesLabel')}
            </p>
            <Tabs
              value={languages}
              onValueChange={(val) => {
                setLanguages(val as LanguageTier);
              }}
            >
              <TabsList>
                <TabsTrigger value="1">{t('pricing.estimator.languageOptions.one')}</TabsTrigger>
                <TabsTrigger value="2">{t('pricing.estimator.languageOptions.two')}</TabsTrigger>
                <TabsTrigger value="3">{t('pricing.estimator.languageOptions.three')}</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* 3. Support switch */}
          <div className="flex items-start justify-between gap-4 rounded-control border border-border bg-bg-subtle p-4">
            <div className="flex flex-col gap-0.5">
              <Label htmlFor="est-support" className="cursor-pointer font-semibold">
                {t('pricing.estimator.maintenanceLabel')}
              </Label>
              <p className="text-caption text-fg-muted">
                {t('pricing.estimator.maintenanceHelper')}
              </p>
            </div>
            <Switch
              id="est-support"
              checked={includeSupport}
              onCheckedChange={setIncludeSupport}
            />
          </div>
        </div>

        {/* Live Summary Panel */}
        <div className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between gap-6 cx-cut-card border border-ink-800 bg-ink-950 p-6 text-white sm:p-8">
            <div className="flex flex-col gap-5">
              <span className="text-caption font-semibold text-xblue">
                {t('pricing.estimator.summaryTitle')}
              </span>

              {estimate ? (
                <>
                  <div>
                    <p className="text-caption text-ink-400">
                      {t('pricing.estimator.estimatedInvestment')}
                    </p>
                    <p className="mt-1 flex items-baseline gap-2 font-heading text-h1 text-white">
                      <span dir="ltr">{formatDzd(estimate.totalDzd)}</span>
                      <span className="text-small font-semibold text-ink-200">
                        {t('common.dzd')}
                      </span>
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 border-t border-ink-800 pt-5 sm:grid-cols-2">
                    <div>
                      <p className="text-caption text-ink-400">
                        {t('pricing.estimator.estimatedTimeline')}
                      </p>
                      <p className="mt-0.5 font-heading text-h3 text-white">
                        <span dir="ltr">
                          {estimate.minWeeks}–{estimate.maxWeeks}
                        </span>{' '}
                        {t('common.weeks')}
                      </p>
                    </div>
                    <div>
                      <p className="text-caption text-ink-400">
                        {t('pricing.estimator.milestonesLabel')}
                      </p>
                      <p className="mt-0.5 text-caption font-medium text-ink-200">
                        {t('pricing.estimator.milestonesValue')}
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-small text-ink-200">{t('pricing.estimator.emptyPrompt')}</p>
              )}
            </div>

            {estimate ? (
              <Button asChild size="lg" variant="primary" className="w-full">
                <Link
                  to={`/contact?service=${estimate.serviceParam}&package=${estimate.budgetParam}&estimate=${encodeURIComponent(estimate.summaryText)}`}
                  onClick={() => {
                    trackEvent('cta_click', {
                      location: 'scope_estimator',
                      totalDzd: estimate.totalDzd,
                    });
                  }}
                >
                  <span>{t('pricing.estimator.cta')}</span>
                  <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                </Link>
              </Button>
            ) : (
              <Button size="lg" variant="primary" disabled className="w-full">
                {t('pricing.estimator.cta')}
              </Button>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
