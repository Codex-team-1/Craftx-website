import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { AuroraBeamsBackground } from '@/components/backgrounds/AuroraBeamsBackground';
import { InteractiveGridBackground } from '@/components/backgrounds/InteractiveGridBackground';
import {
  AnimatedGlobeIcon,
  AnimatedLayersIcon,
  AnimatedSmartphoneIcon,
  AnimatedSparklesIcon,
} from '@/components/icons/AnimatedIcons';
import { KineticText, ShinyText } from '@/components/motion/KineticText';
import { MagneticWrapper } from '@/components/motion/MagneticButton';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { HeroIllustration } from '@/components/sections/HeroIllustration';
import { Button } from '@/components/ui/button';
import { SERVICES_DATA, type ServiceIconKey } from '@/data/services';
import { trackEvent } from '@/lib/analytics';
import { prefetchRoute } from '@/lib/prefetch';

const MINI_ICONS: Record<ServiceIconKey, typeof AnimatedGlobeIcon> = {
  globe: AnimatedGlobeIcon,
  smartphone: AnimatedSmartphoneIcon,
  layers: AnimatedLayersIcon,
  sparkles: AnimatedSparklesIcon,
};

export function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden border-b border-border bg-bg py-10 sm:py-14 lg:py-24">
      <AuroraBeamsBackground intensity="medium" />
      <InteractiveGridBackground variant="blueprint" cellSize={44} />

      <div className="cx-container relative z-10">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Copy column */}
          <div className="flex flex-col items-start gap-6 lg:col-span-6">
            {/* Kinetic Display Headline */}
            <h1 className="font-heading text-h1 text-fg sm:text-display">
              <KineticText text={t('hero.titleStart')} />{' '}
              <ShinyText>{t('hero.titleHighlight')}</ShinyText>
            </h1>

            <MotionReveal immediate delay={0.03}>
              <p className="max-w-xl text-body text-fg-muted sm:text-lg leading-relaxed">
                {t('hero.subtitle')}
              </p>
            </MotionReveal>

            {/* Shimmer & Magnetic Dual CTAs */}
            <MotionReveal immediate delay={0.05} className="flex flex-wrap items-center gap-3.5 pt-1">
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
                      trackEvent('cta_click', { location: 'hero_primary' });
                    }}
                  >
                    <span>{t('hero.primaryCta')}</span>
                    <ArrowRight
                      className="h-4 w-4 rtl-flip transition-transform duration-fast group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>
              </MagneticWrapper>

              <Button asChild size="lg" variant="outline">
                <Link
                  to="/#portfolio"
                  onClick={() => {
                    trackEvent('cta_click', { location: 'hero_secondary' });
                  }}
                >
                  {t('hero.secondaryCta')}
                </Link>
              </Button>
            </MotionReveal>

            {/* Quick discipline jump pills anchored to #services */}
            <MotionReveal immediate delay={0.07} className="flex flex-wrap items-center gap-2 pt-1">
              <span className="me-1 text-caption font-medium text-fg-subtle">
                {t('hero.quickLinksLabel')}
              </span>
              {SERVICES_DATA.map((service) => {
                const MiniIcon = MINI_ICONS[service.icon];
                return (
                  <Link
                    key={service.slug}
                    to="/#services"
                    className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-border bg-surface/80 px-3.5 py-2 text-caption font-medium text-fg-muted backdrop-blur-sm transition-all duration-fast ease-craft hover:-translate-y-0.5 hover:border-brand-xblue/50 hover:bg-accent-soft hover:text-accent-text hover:shadow-sm active:scale-[0.98] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40 sm:min-h-[36px] sm:px-3 sm:py-1.5"
                  >
                    <MiniIcon size={14} className="text-accent-text" />
                    <span>{t(`services.items.${service.slug}.title`)}</span>
                  </Link>
                );
              })}
            </MotionReveal>
          </div>

          {/* Modern 3D-Styled Vector & Glassmorphic Studio Illustration */}
          <MotionReveal immediate delay={0.04} className="lg:col-span-6">
            <HeroIllustration />
          </MotionReveal>
        </div>
      </div>

      {/* Hairline gradient bottom divider */}
      <div
        aria-hidden="true"
        className="cx-hairline-divider pointer-events-none absolute inset-x-0 bottom-0 h-px"
      />
    </section>
  );
}
