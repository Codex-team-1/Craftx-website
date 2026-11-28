import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { PortfolioCard } from '@/components/sections/PortfolioCard';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PROJECTS_DATA, type ProjectCategory } from '@/data/projects';

type FilterValue = 'all' | ProjectCategory;

export function PortfolioSection() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<FilterValue>('all');

  const filteredProjects =
    filter === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === filter);

  return (
    <section
      aria-labelledby="portfolio-heading"
      className="border-y border-border bg-bg-subtle py-16 lg:py-24"
    >
      <div className="cx-container">
        <MotionReveal className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl flex flex-col gap-3">
            <span className="text-caption font-semibold text-accent-text">
              {t('portfolio.eyebrow')}
            </span>
            <h2 id="portfolio-heading" className="font-heading text-h1 text-fg">
              {t('portfolio.title')}
            </h2>
            <p className="text-body text-fg-muted">{t('portfolio.subtitle')}</p>
          </div>

          <Tabs
            value={filter}
            onValueChange={(val) => {
              setFilter(val as FilterValue);
            }}
          >
            <TabsList aria-label={t('portfolio.eyebrow')}>
              <TabsTrigger value="all">{t('portfolio.filters.all')}</TabsTrigger>
              <TabsTrigger value="web">{t('portfolio.filters.web')}</TabsTrigger>
              <TabsTrigger value="mobile">{t('portfolio.filters.mobile')}</TabsTrigger>
              <TabsTrigger value="branding">{t('portfolio.filters.branding')}</TabsTrigger>
            </TabsList>
          </Tabs>
        </MotionReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <MotionReveal key={project.slug} delay={index * 0.05} className="h-full">
              <PortfolioCard project={project} />
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
