import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { InteractiveGridBackground } from '@/components/backgrounds/InteractiveGridBackground';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { PortfolioCard } from '@/components/sections/PortfolioCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FEATURED_PROJECTS } from '@/data/projects';
import { trackEvent } from '@/lib/analytics';
import { prefetchRoute } from '@/lib/prefetch';

/**
 * Landing-page Projects section highlighting the two featured deliveries (Maibi & Foda)
 * in a clean vertical editorial list, with a direct link to the full `/projects` page.
 */
export function PortfolioSection() {
  const { t } = useTranslation();

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="scroll-mt-20 relative overflow-hidden border-y border-border bg-bg-subtle/75 py-12 sm:py-16 lg:py-24"
    >
      <InteractiveGridBackground variant="dots" interactive={false} />

      <div className="cx-container relative z-10">
        <MotionReveal className="mb-8 flex max-w-2xl flex-col items-start gap-3 sm:mb-12">
          <Badge variant="accent">{t('portfolio.eyebrow')}</Badge>
          <h2 id="portfolio-heading" className="font-heading text-h1 text-fg">
            {t('portfolio.title')}
          </h2>
          <p className="text-body text-fg-muted">{t('portfolio.homeSubtitle')}</p>
        </MotionReveal>

        <div className="flex flex-col gap-6">
          {FEATURED_PROJECTS.map((project, index) => (
            <MotionReveal key={project.slug} delay={index * 0.08}>
              <PortfolioCard project={project} index={index} />
            </MotionReveal>
          ))}
        </div>

        <MotionReveal delay={0.14} className="mt-10 flex justify-center">
          <Button asChild size="lg" variant="dark">
            <Link
              to="/projects"
              onMouseEnter={() => {
                prefetchRoute('/projects');
              }}
              onFocus={() => {
                prefetchRoute('/projects');
              }}
              onClick={() => {
                trackEvent('cta_click', { location: 'portfolio_see_more' });
              }}
            >
              <span>{t('portfolio.seeMore')}</span>
              <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
            </Link>
          </Button>
        </MotionReveal>
      </div>
    </section>
  );
}
