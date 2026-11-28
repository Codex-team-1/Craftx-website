import { useTranslation } from 'react-i18next';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { PricingCard } from '@/components/sections/PricingCard';
import { ScopeEstimator } from '@/components/sections/ScopeEstimator';
import { PRICING_TIERS } from '@/data/team';

export function PricingSection() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="pricing-heading"
      className="border-y border-border bg-bg-subtle py-16 lg:py-24"
    >
      <div className="cx-container">
        <MotionReveal className="mb-12 flex flex-col gap-3 max-w-2xl">
          <span className="text-caption font-semibold text-accent-text">
            {t('pricing.eyebrow')}
          </span>
          <h2 id="pricing-heading" className="font-heading text-h1 text-fg">
            {t('pricing.title')}
          </h2>
          <p className="text-body text-fg-muted">{t('pricing.subtitle')}</p>
        </MotionReveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, index) => (
            <MotionReveal key={tier.id} delay={index * 0.05} className="h-full">
              <PricingCard tier={tier} />
            </MotionReveal>
          ))}
        </div>

        <p className="mt-8 text-small text-fg-muted">{t('pricing.note')}</p>

        <MotionReveal delay={0.1}>
          <ScopeEstimator />
        </MotionReveal>
      </div>
    </section>
  );
}
