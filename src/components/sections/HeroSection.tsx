import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SERVICES_DATA } from '@/data/services';
import { trackEvent } from '@/lib/analytics';
import { CRAFTX_EASE } from '@/lib/motion';

export function HeroSection() {
  const { t } = useTranslation();
  const prefersReduced = useReducedMotion();

  return (
    <section className="border-b border-border bg-bg py-14 lg:py-24">
      <div className="cx-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Copy column */}
          <MotionReveal className="flex flex-col items-start gap-6 lg:col-span-7">
            <Badge variant="accent">{t('hero.badge')}</Badge>

            <h1 className="font-heading text-h1 text-fg sm:text-display">
              {t('hero.titleStart')}{' '}
              <span className="text-accent-text">{t('hero.titleHighlight')}</span>
            </h1>

            <p className="max-w-xl text-body text-fg-muted sm:text-lg leading-relaxed">
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild size="lg" variant="primary">
                <Link
                  to="/contact"
                  onClick={() => {
                    trackEvent('cta_click', { location: 'hero_primary' });
                  }}
                >
                  <span>{t('hero.primaryCta')}</span>
                  <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link
                  to="/portfolio"
                  onClick={() => {
                    trackEvent('cta_click', { location: 'hero_secondary' });
                  }}
                >
                  {t('hero.secondaryCta')}
                </Link>
              </Button>
            </div>

            {/* Quick discipline jump pills */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="me-1 text-caption font-medium text-fg-subtle">
                {t('hero.quickLinksLabel')}
              </span>
              {SERVICES_DATA.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="rounded-full border border-border bg-bg-subtle px-3 py-1 text-caption font-medium text-fg-muted transition-colors duration-fast ease-craft hover:border-accent hover:bg-accent-soft hover:text-accent-text focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40"
                >
                  {t(`services.items.${service.slug}.title`)}
                </Link>
              ))}
            </div>
          </MotionReveal>

          {/* Iconic CraftX Brand Monolith — faithful to Design System v1.0 */}
          <MotionReveal delay={0.1} className="lg:col-span-5">
            <div className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden cx-cut-card border border-ink-800 bg-ink-950 p-8 text-white shadow-raised sm:min-h-[400px] sm:p-10">
              {/* Subtle architectural blueprint grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)',
                  backgroundSize: '36px 36px',
                }}
              />

              {/* Forward diagonal X Blue 400 slab (mirrors cleanly in RTL, matching PDF pages 3 & 5) */}
              <motion.div
                aria-hidden="true"
                initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
                animate={prefersReduced ? undefined : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.15, ease: CRAFTX_EASE }}
                className="pointer-events-none absolute bottom-0 end-0 h-36 w-52 origin-bottom-right bg-brand-xblue transition-transform duration-slow ease-craft group-hover:scale-[1.03] ltr:[clip-path:polygon(100%_0,0_100%,100%_100%)] rtl:[clip-path:polygon(0_0,0_100%,100%_100%)] rtl:origin-bottom-left sm:h-44 sm:w-64"
              />

              {/* Centered Oversized CraftX C+X Mark & Wordmark */}
              <motion.div
                dir="ltr"
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08, ease: CRAFTX_EASE }}
                className="relative z-10 flex flex-1 flex-col items-center justify-center py-6 select-none"
              >
                <svg
                  width="210"
                  height="140"
                  viewBox="0 0 120 80"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="h-28 w-auto transition-transform duration-slow ease-craft group-hover:-translate-y-1 sm:h-36"
                >
                  <path
                    d="M44 10C22.46 10 6 24.18 6 42C6 59.82 22.46 74 44 74C52.8 74 60.8 71.2 67.2 66.4L97.5 36.1L114 14H86.5L56.8 43.7C53.2 46.8 48.8 48.5 44 48.5C33.8 48.5 26 45.6 26 42C26 38.4 33.8 35.5 44 35.5C49.6 35.5 54.6 37.3 58.2 40.3L73.5 25C66 15.6 55.6 10 44 10Z"
                    fill="#FFFFFF"
                  />
                  <path d="M84 48L108 74H79.5L69.5 62.5L84 48Z" fill="#3F6BFA" />
                </svg>

                <span className="mt-4 font-heading text-3xl font-bold tracking-[0.1em] uppercase leading-none text-white sm:text-4xl">
                  CRAFT<span className="text-brand-xblue">X</span>
                </span>
              </motion.div>

              {/* Brand meaning anchor clear of the diagonal slab */}
              <div className="relative z-10 flex max-w-[65%] flex-col gap-1 pt-2">
                <p className="font-heading text-small font-bold text-white">
                  {t('hero.visualMeaning')}
                </p>
                <p className="text-caption text-ink-400">{t('hero.visualSubmeaning')}</p>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
