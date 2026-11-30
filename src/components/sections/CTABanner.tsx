import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { AuroraBeamsBackground } from '@/components/backgrounds/AuroraBeamsBackground';
import { DottedGlowBackground } from '@/components/backgrounds/DottedGlowBackground';
import { RocketLaunchLottie } from '@/components/lottie/LottieScenes';
import { MagneticWrapper } from '@/components/motion/MagneticButton';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { Button } from '@/components/ui/button';
import { trackEvent } from '@/lib/analytics';
import { prefetchRoute } from '@/lib/prefetch';

export interface CTABannerProps {
  showSecondary?: boolean;
}

export function CTABanner({ showSecondary = true }: CTABannerProps) {
  const { t } = useTranslation();

  return (
    <section className="py-12 sm:py-16 lg:py-24">
      <div className="cx-container">
        <MotionReveal>
          <SpotlightCard darkSurface cutCorner borderBeam raised>
            <AuroraBeamsBackground darkSurface intensity="vivid" />
            <DottedGlowBackground />

            <div className="relative z-10 flex flex-col items-start justify-between gap-6 px-5 py-10 sm:gap-8 sm:px-12 lg:flex-row lg:items-center lg:px-16 lg:py-16">
              <div className="flex max-w-xl flex-col gap-3">
                <span className="text-caption font-semibold text-xblue">
                  {t('ctaBanner.eyebrow')}
                </span>
                <h2 className="font-heading text-h1 text-white">{t('ctaBanner.title')}</h2>
                <p className="text-body text-ink-200">{t('ctaBanner.subtitle')}</p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                {/* Rocket Launch Lottie Animation */}
                <RocketLaunchLottie className="hidden h-24 w-24 shrink-0 sm:block" />

                <div className="flex flex-wrap items-center gap-3.5">
                  <MagneticWrapper>
                    <Button asChild size="lg" variant="primary">
                      <Link
                        to="/contact"
                        onMouseEnter={() => {
                          prefetchRoute('/contact');
                        }}
                        onFocus={() => {
                          prefetchRoute('/contact');
                        }}
                        onClick={() => {
                          trackEvent('cta_click', { location: 'cta_banner' });
                        }}
                      >
                        <span>{t('ctaBanner.primaryCta')}</span>
                        <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                      </Link>
                    </Button>
                  </MagneticWrapper>

                  {showSecondary && (
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="border-white/15 bg-ink-800/75 text-white backdrop-blur-md hover:border-brand-xblue/60 hover:bg-ink-800 hover:text-white"
                    >
                      <Link to="/#portfolio">{t('ctaBanner.secondaryCta')}</Link>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </MotionReveal>
      </div>
    </section>
  );
}
