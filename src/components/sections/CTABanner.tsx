import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { Button } from '@/components/ui/button';
import { trackEvent } from '@/lib/analytics';

export function CTABanner() {
  const { t } = useTranslation();

  return (
    <section className="py-16 lg:py-24">
      <div className="cx-container">
        <MotionReveal>
          <div className="relative overflow-hidden cx-cut-card bg-ink-950 px-6 py-12 text-white shadow-raised sm:px-12 lg:px-16 lg:py-16">
            {/* CraftX signature forward diagonal X Blue 400 slab */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -end-16 h-64 w-80 -rotate-12 bg-brand-xblue sm:h-72 sm:w-96"
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl flex flex-col gap-3">
                <span className="text-caption font-semibold text-xblue">
                  {t('ctaBanner.eyebrow')}
                </span>
                <h2 className="font-heading text-h1 text-white">{t('ctaBanner.title')}</h2>
                <p className="text-body text-ink-200">{t('ctaBanner.subtitle')}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button asChild size="lg" variant="primary">
                  <Link
                    to="/contact"
                    onClick={() => {
                      trackEvent('cta_click', { location: 'cta_banner' });
                    }}
                  >
                    <span>{t('ctaBanner.primaryCta')}</span>
                    <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-ink-600 bg-ink-800/80 text-white hover:bg-ink-800 hover:text-white"
                >
                  <Link to="/portfolio">{t('ctaBanner.secondaryCta')}</Link>
                </Button>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
