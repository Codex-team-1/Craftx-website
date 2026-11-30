import { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Globe, LayoutGrid, Smartphone, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { PageHeroShell } from '@/components/backgrounds/PageHeroShell';
import { WebLayoutLottie } from '@/components/lottie/LottieScenes';
import { KineticText } from '@/components/motion/KineticText';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { CTABanner } from '@/components/sections/CTABanner';
import { PortfolioCard } from '@/components/sections/PortfolioCard';
import { Seo } from '@/components/seo/Seo';
import { Badge } from '@/components/ui/badge';
import { PROJECTS_DATA, type ProjectCategory } from '@/data/projects';
import { CRAFTX_EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';

type FilterValue = 'all' | ProjectCategory;

/**
 * Dedicated `/projects` showcase page listing all client deliveries and concept studies
 * with category filtering, scannable case-study rows, and an integrated project CTA.
 */
export function ProjectsPage() {
  const { t } = useTranslation();
  const prefersReduced = useReducedMotion() ?? false;
  const [filter, setFilter] = useState<FilterValue>('all');

  const filters: readonly {
    value: FilterValue;
    label: string;
    icon: typeof LayoutGrid;
    count: number;
  }[] = [
    {
      value: 'all',
      label: t('portfolio.filters.all'),
      icon: LayoutGrid,
      count: PROJECTS_DATA.length,
    },
    {
      value: 'web',
      label: t('portfolio.filters.web'),
      icon: Globe,
      count: PROJECTS_DATA.filter((item) => item.category === 'web').length,
    },
    {
      value: 'mobile',
      label: t('portfolio.filters.mobile'),
      icon: Smartphone,
      count: PROJECTS_DATA.filter((item) => item.category === 'mobile').length,
    },
    {
      value: 'branding',
      label: t('portfolio.filters.branding'),
      icon: Sparkles,
      count: PROJECTS_DATA.filter((item) => item.category === 'branding').length,
    },
  ];

  const filteredProjects =
    filter === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === filter);

  return (
    <>
      <Seo
        title={`${t('nav.portfolio')} | CraftX Team`}
        description={t('portfolio.pageSubtitle')}
        path="/projects"
      />

      <PageHeroShell>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <MotionReveal className="flex max-w-2xl flex-col items-start gap-4 lg:col-span-8">
            <Link
              to="/#portfolio"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] py-2 text-small font-medium text-fg-muted transition-colors hover:text-fg active:text-fg focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40"
            >
              <ArrowLeft className="h-4 w-4 rtl-flip" aria-hidden="true" />
              <span>{t('common.backHome')}</span>
            </Link>

            <Badge variant="accent">{t('portfolio.eyebrow')}</Badge>
            <h1 className="font-heading text-h1 text-fg sm:text-display">
              <KineticText text={t('portfolio.pageTitle')} />
            </h1>
            <p className="text-body text-fg-muted sm:text-lg">{t('portfolio.pageSubtitle')}</p>
          </MotionReveal>

          <MotionReveal delay={0.08} className="hidden lg:col-span-4 lg:flex lg:justify-end">
            <WebLayoutLottie className="h-36 w-52" />
          </MotionReveal>
        </div>
      </PageHeroShell>

      <section className="py-10 sm:py-14 lg:py-20">
        <div className="cx-container">
          {/* Category Filter Tabs */}
          <MotionReveal className="mb-8 flex flex-wrap items-center justify-between gap-4 sm:mb-10">
            <LayoutGroup id="projects-page-filter">
              <div
                role="tablist"
                aria-label={t('portfolio.eyebrow')}
                className="inline-flex w-fit flex-wrap items-center gap-1 rounded-2xl border border-border bg-bg-subtle/90 p-1 backdrop-blur-sm sm:rounded-full"
              >
                {filters.map((item) => {
                  const isActive = filter === item.value;
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="projects-tabpanel"
                      onClick={() => {
                        setFilter(item.value);
                      }}
                      className={cn(
                        'relative inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 py-2 text-small font-medium transition-colors sm:min-h-[36px] sm:px-4 sm:py-1.5',
                        'active:scale-[0.98] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40',
                        isActive ? 'text-white dark:text-ink-950' : 'text-fg-muted hover:text-fg',
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={prefersReduced ? undefined : 'projects-page-pill'}
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-ink-950 shadow-sm dark:bg-ink-50"
                        />
                      )}
                      <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                      <span className="relative z-10">{item.label}</span>
                      <span
                        dir="ltr"
                        className={cn(
                          'relative z-10 ms-0.5 font-mono text-[11px]',
                          isActive ? 'opacity-75' : 'text-fg-subtle',
                        )}
                      >
                        {item.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </MotionReveal>

          {/* Clean Horizontal Project Rows */}
          <motion.div
            id="projects-tabpanel"
            role="tabpanel"
            layout={!prefersReduced}
            className="flex flex-col gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.slug}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, delay: index * 0.04, ease: CRAFTX_EASE }}
                >
                  <PortfolioCard project={project} index={index} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <CTABanner showSecondary={false} />
    </>
  );
}
