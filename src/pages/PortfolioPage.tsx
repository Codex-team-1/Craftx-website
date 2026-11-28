import { useState } from 'react';
import { ArrowLeft, ExternalLink, Maximize2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, Navigate, useParams } from 'react-router-dom';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { CTABanner } from '@/components/sections/CTABanner';
import { PortfolioCard } from '@/components/sections/PortfolioCard';
import { ProjectPreviewArtwork } from '@/components/sections/ProjectPreviewArtwork';
import { Seo } from '@/components/seo/Seo';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { SmartImage } from '@/components/ui/smart-image';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getProjectBySlug, PROJECTS_DATA, type ProjectCategory } from '@/data/projects';

type FilterValue = 'all' | ProjectCategory;

interface ProjectMetric {
  label: string;
  value: string;
}

export function PortfolioPage() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<FilterValue>('all');

  const filtered =
    filter === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === filter);

  return (
    <>
      <Seo
        title={`${t('nav.portfolio')} | CraftX Team`}
        description={t('portfolio.pageSubtitle')}
        path="/portfolio"
      />

      <section className="border-b border-border bg-bg-subtle py-16 lg:py-20">
        <div className="cx-container flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <MotionReveal className="max-w-2xl flex flex-col gap-4">
            <span className="text-caption font-semibold text-accent-text">
              {t('portfolio.eyebrow')}
            </span>
            <h1 className="font-heading text-h1 text-fg sm:text-display">
              {t('portfolio.pageTitle')}
            </h1>
            <p className="text-body text-fg-muted sm:text-lg">{t('portfolio.pageSubtitle')}</p>
          </MotionReveal>

          <Tabs
            value={filter}
            onValueChange={(value) => {
              setFilter(value as FilterValue);
            }}
          >
            <TabsList>
              <TabsTrigger value="all">{t('portfolio.filters.all')}</TabsTrigger>
              <TabsTrigger value="web">{t('portfolio.filters.web')}</TabsTrigger>
              <TabsTrigger value="mobile">{t('portfolio.filters.mobile')}</TabsTrigger>
              <TabsTrigger value="branding">{t('portfolio.filters.branding')}</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="cx-container grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((project, index) => (
            <MotionReveal key={project.slug} delay={index * 0.05} className="h-full">
              <PortfolioCard project={project} />
            </MotionReveal>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}

export function CaseStudyPage() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const project = getProjectBySlug(slug);
  const [activeScreenIndex, setActiveScreenIndex] = useState<number | null>(null);

  if (!project) {
    return <Navigate to="/portfolio" replace />;
  }

  const title = t(`portfolio.items.${project.slug}.title`);
  const summary = t(`portfolio.items.${project.slug}.summary`);
  const problem = t(`portfolio.items.${project.slug}.problem`);
  const solution = t(`portfolio.items.${project.slug}.solution`);
  const result = t(`portfolio.items.${project.slug}.result`);
  const metrics = t(`portfolio.items.${project.slug}.metrics`, {
    returnObjects: true,
  }) as ProjectMetric[];
  const categoryLabel = t(`portfolio.categories.${project.category}`);

  const activeScreenSrc =
    activeScreenIndex !== null ? project.galleryImages[activeScreenIndex] : undefined;
  const activeScreenVariant = activeScreenIndex === 1 ? 'screen-2' : 'screen-1';

  return (
    <>
      <Seo
        title={`${title} | CraftX Team`}
        description={summary}
        path={`/portfolio/${project.slug}`}
      />

      <section className="border-b border-border bg-bg-subtle py-14 lg:py-20">
        <div className="cx-container">
          <MotionReveal className="flex flex-col items-start gap-5 max-w-3xl">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-small font-medium text-fg-muted transition-colors hover:text-fg"
            >
              <ArrowLeft className="h-4 w-4 rtl-flip" aria-hidden="true" />
              <span>{t('portfolio.caseStudy.backToWork')}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="accent">{categoryLabel}</Badge>
              <Badge variant={project.isConcept ? 'warning' : 'success'}>
                {project.isConcept ? t('common.conceptBadge') : t('common.deliveredBadge')}
              </Badge>
              <Badge variant="outline">{project.year}</Badge>
            </div>

            <h1 className="font-heading text-h1 text-fg sm:text-display">{title}</h1>
            <p className="text-body text-fg-muted sm:text-lg leading-relaxed">{summary}</p>

            {project.liveUrl && (
              <Button asChild variant="outline">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <span>{t('common.visitLiveSite')}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            )}
          </MotionReveal>

          {/* Hero Cover Image */}
          <MotionReveal delay={0.08} className="mt-10">
            <div className="aspect-[16/9] w-full overflow-hidden cx-cut-card border border-border bg-surface">
              <SmartImage
                src={project.coverImage}
                alt={title}
                width={1200}
                height={675}
                fallbackLabel={title}
                fallbackNode={<ProjectPreviewArtwork slug={project.slug} variant="cover" />}
                eager
              />
            </div>
          </MotionReveal>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="cx-container">
          {/* Metrics row */}
          <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {metrics.map((metric) => (
              <Card key={metric.label} className="p-5">
                <p className="text-caption font-medium text-fg-muted">{metric.label}</p>
                <p className="mt-1 font-heading text-h2 text-fg">{metric.value}</p>
              </Card>
            ))}
          </div>

          {/* Problem / Solution / Result */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-8">
              <Card cutCorner className="p-6 sm:p-8">
                <h2 className="font-heading text-h2 text-fg">
                  {t('portfolio.caseStudy.problemTitle')}
                </h2>
                <p className="mt-3 text-body text-fg-muted leading-relaxed">{problem}</p>
              </Card>

              <Card cutCorner className="p-6 sm:p-8">
                <h2 className="font-heading text-h2 text-fg">
                  {t('portfolio.caseStudy.solutionTitle')}
                </h2>
                <p className="mt-3 text-body text-fg-muted leading-relaxed">{solution}</p>
              </Card>

              <Card cutCorner className="p-6 sm:p-8">
                <h2 className="font-heading text-h2 text-fg">
                  {t('portfolio.caseStudy.resultTitle')}
                </h2>
                <p className="mt-3 text-body text-fg-muted leading-relaxed">{result}</p>
              </Card>
            </div>

            <aside className="lg:col-span-4">
              <Card className="sticky top-28 p-6 flex flex-col gap-5">
                <h2 className="font-heading text-h3 text-fg">
                  {t('portfolio.caseStudy.techTitle')}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} variant="default">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <div className="border-t border-border pt-4 flex flex-col gap-2 text-small">
                  <div className="flex justify-between">
                    <span className="text-fg-muted">{t('portfolio.caseStudy.metaCategory')}</span>
                    <span className="font-medium text-fg">{categoryLabel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-fg-muted">{t('portfolio.caseStudy.metaYear')}</span>
                    <span className="font-medium text-fg">{project.year}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-fg-muted">{t('portfolio.caseStudy.metaStatus')}</span>
                    <span className="font-medium text-fg">
                      {project.isConcept ? t('common.conceptBadge') : t('common.deliveredBadge')}
                    </span>
                  </div>
                </div>
              </Card>
            </aside>
          </div>

          {/* Product Screens Gallery with Lightbox Trigger */}
          <div className="mt-14">
            <h2 className="mb-6 font-heading text-h2 text-fg">
              {t('portfolio.caseStudy.screenshotsTitle')}
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.galleryImages.map((imgSrc, idx) => {
                const screenVariant = idx === 0 ? 'screen-1' : 'screen-2';
                return (
                  <button
                    key={imgSrc}
                    type="button"
                    onClick={() => {
                      setActiveScreenIndex(idx);
                    }}
                    aria-label={`${title} — ${t('portfolio.caseStudy.zoomHint')} ${String(idx + 1)}`}
                    className="group relative aspect-[16/10] overflow-hidden rounded-card border border-border bg-bg-subtle text-start transition-all duration-base ease-craft hover:border-ink-400/70 hover:shadow-raised focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40"
                  >
                    <SmartImage
                      src={imgSrc}
                      alt={`${title} screen ${String(idx + 1)}`}
                      width={800}
                      height={500}
                      fallbackLabel={`${title} · Screen 0${String(idx + 1)}`}
                      fallbackNode={
                        <ProjectPreviewArtwork slug={project.slug} variant={screenVariant} />
                      }
                    />
                    <span className="pointer-events-none absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/90 px-3 py-1 text-caption font-medium text-fg opacity-0 backdrop-blur-sm transition-opacity duration-fast group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t('portfolio.caseStudy.zoomHint')}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Screenshot Lightbox Dialog */}
      <Dialog
        open={activeScreenIndex !== null}
        onOpenChange={(open) => {
          if (!open) {
            setActiveScreenIndex(null);
          }
        }}
      >
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>
              {title} · Screen 0{String((activeScreenIndex ?? 0) + 1)}
            </DialogTitle>
            <DialogDescription>{categoryLabel}</DialogDescription>
          </DialogHeader>
          {activeScreenSrc && (
            <div className="aspect-[16/10] w-full overflow-hidden rounded-control border border-border bg-bg-subtle">
              <SmartImage
                src={activeScreenSrc}
                alt={`${title} screen ${String((activeScreenIndex ?? 0) + 1)}`}
                width={1200}
                height={750}
                fallbackNode={
                  <ProjectPreviewArtwork slug={project.slug} variant={activeScreenVariant} />
                }
                eager
              />
            </div>
          )}
        </DialogContent>
      </Dialog>

      <CTABanner />
    </>
  );
}
