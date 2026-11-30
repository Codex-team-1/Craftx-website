import { useState } from 'react';
import { ArrowRight, ExternalLink, Globe, Smartphone, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { ProjectPreviewArtwork } from '@/components/sections/ProjectPreviewArtwork';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { SmartImage } from '@/components/ui/smart-image';
import type { ProjectCategory, ProjectItem } from '@/data/projects';
import { cn } from '@/lib/utils';

interface ProjectMetric {
  label: string;
  value: string;
}

const CATEGORY_ICONS: Record<ProjectCategory, typeof Globe> = {
  web: Globe,
  mobile: Smartphone,
  branding: Sparkles,
};

export interface PortfolioCardProps {
  project: ProjectItem;
  index?: number;
  className?: string;
}

/**
 * Clean, scannable horizontal project showcase row featuring artwork preview,
 * key delivery metrics, concise narrative, and an interactive case study modal.
 */
export function PortfolioCard({ project, index, className }: PortfolioCardProps) {
  const { t } = useTranslation();
  const [modalOpen, setModalOpen] = useState(false);

  const title = t(`portfolio.items.${project.slug}.title`);
  const summary = t(`portfolio.items.${project.slug}.summary`);
  const problem = t(`portfolio.items.${project.slug}.problem`);
  const solution = t(`portfolio.items.${project.slug}.solution`);
  const result = t(`portfolio.items.${project.slug}.result`);
  const metrics = t(`portfolio.items.${project.slug}.metrics`, {
    returnObjects: true,
  }) as ProjectMetric[];
  const categoryLabel = t(`portfolio.categories.${project.category}`);
  const CategoryIcon = CATEGORY_ICONS[project.category];

  return (
    <>
      <SpotlightCard
        cutCorner
        className={cn(
          'hover:-translate-y-0.5 hover:shadow-raised',
          className,
        )}
      >
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          {/* Project visual frame */}
          <div className="p-4 pb-0 lg:col-span-5 lg:p-5 lg:pe-0">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-control border border-border/80 bg-bg-subtle lg:aspect-auto lg:h-full lg:min-h-[240px]">
              <SmartImage
                src={project.coverImage}
                alt={`${title} — ${categoryLabel}`}
                width={640}
                height={400}
                sizes="(max-width: 1023px) 100vw, 42vw"
                fallbackLabel={title}
                fallbackNode={<ProjectPreviewArtwork slug={project.slug} variant="cover" />}
                className="transition-transform duration-slow ease-craft group-hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Editorial copy & scannable highlights */}
          <div className="flex flex-col justify-between gap-5 p-5 sm:p-7 lg:col-span-7 lg:px-8 lg:py-7">
            <div className="flex flex-col gap-3.5">
              {/* Calm single-line metadata header */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2.5 text-caption">
                  {typeof index === 'number' && (
                    <>
                      <span className="font-mono font-semibold text-fg-subtle" dir="ltr">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true" className="text-border">
                        /
                      </span>
                    </>
                  )}
                  <span className="inline-flex items-center gap-1.5 font-semibold text-accent-text">
                    <CategoryIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{categoryLabel}</span>
                  </span>
                  <span aria-hidden="true" className="text-border">
                    ·
                  </span>
                  <span className="font-mono text-fg-subtle" dir="ltr">
                    {project.year}
                  </span>
                </div>

                <Badge variant={project.isConcept ? 'warning' : 'success'}>
                  {project.isConcept ? t('common.conceptBadge') : t('common.deliveredBadge')}
                </Badge>
              </div>

              {/* Title & summary */}
              <div>
                <CardTitle className="text-h2 font-bold tracking-tight transition-colors duration-fast group-hover:text-accent-text">
                  {title}
                </CardTitle>
                <p className="mt-2 max-w-2xl text-body text-fg-muted leading-relaxed">
                  {summary}
                </p>
              </div>

              {/* Open key impact metrics row */}
              <dl className="grid grid-cols-1 gap-3 border-t border-border/70 pt-4 sm:grid-cols-3 sm:gap-4">
                {metrics.slice(0, 3).map((metric) => (
                  <div key={metric.label} className="min-w-0">
                    <dd className="break-words font-heading text-small font-bold text-fg sm:text-body">
                      {metric.value}
                    </dd>
                    <dt className="mt-0.5 break-words text-caption text-fg-subtle">
                      {metric.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </div>

            {/* Clean action & stack line */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-4">
              <button
                type="button"
                onClick={() => {
                  setModalOpen(true);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] py-2 text-small font-semibold text-accent-text transition-colors hover:text-accent-hover active:opacity-80 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40"
              >
                <span>{t('common.viewCaseStudy')}</span>
                <ArrowRight
                  className="h-4 w-4 rtl-flip transition-transform duration-fast group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <div className="flex flex-wrap items-center gap-4">
                <span
                  dir="ltr"
                  className="hidden font-mono text-caption text-fg-subtle sm:inline"
                >
                  {project.techStack.slice(0, 3).join(' · ')}
                </span>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-[6px] py-2 text-caption font-medium text-fg-muted transition-colors hover:text-fg active:opacity-80 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40"
                  >
                    <span>{t('common.visitLiveSite')}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </SpotlightCard>

      {/* In-page Case Study Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-h-[90dvh] sm:max-w-3xl">
          <DialogHeader>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge variant="accent">{categoryLabel}</Badge>
              <Badge variant={project.isConcept ? 'warning' : 'success'}>
                {project.isConcept ? t('common.conceptBadge') : t('common.deliveredBadge')}
              </Badge>
              <Badge variant="outline">{project.year}</Badge>
            </div>
            <DialogTitle className="text-h2">{title}</DialogTitle>
            <DialogDescription className="pt-1 text-body leading-relaxed">
              {summary}
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-5 py-2">
            {/* Cover preview */}
            <div className="aspect-[16/9] w-full overflow-hidden rounded-control border border-border bg-bg-subtle">
              <SmartImage
                src={project.coverImage}
                alt={title}
                width={960}
                height={540}
                sizes="(max-width: 768px) 100vw, 768px"
                fallbackLabel={title}
                fallbackNode={<ProjectPreviewArtwork slug={project.slug} variant="cover" />}
                eager
              />
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-control border border-border bg-bg-subtle p-3.5"
                >
                  <p className="text-caption text-fg-muted">{metric.label}</p>
                  <p className="mt-0.5 font-heading text-body font-bold text-fg">{metric.value}</p>
                </div>
              ))}
            </div>

            {/* Problem / Solution / Result */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-control border border-border bg-surface p-4">
                <h4 className="font-heading text-small font-bold text-fg">
                  {t('portfolio.caseStudy.problemTitle')}
                </h4>
                <p className="mt-1.5 text-caption text-fg-muted leading-relaxed">{problem}</p>
              </div>
              <div className="rounded-control border border-border bg-surface p-4">
                <h4 className="font-heading text-small font-bold text-fg">
                  {t('portfolio.caseStudy.solutionTitle')}
                </h4>
                <p className="mt-1.5 text-caption text-fg-muted leading-relaxed">{solution}</p>
              </div>
              <div className="rounded-control border border-border bg-surface p-4">
                <h4 className="font-heading text-small font-bold text-fg">
                  {t('portfolio.caseStudy.resultTitle')}
                </h4>
                <p className="mt-1.5 text-caption text-fg-muted leading-relaxed">{result}</p>
              </div>
            </div>

            {/* Tech Stack */}
            <div dir="ltr" className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <Badge key={tech} variant="default">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          <DialogFooter className="flex flex-wrap justify-between gap-2 pt-2">
            {project.liveUrl && (
              <Button asChild variant="outline">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <span>{t('common.visitLiveSite')}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            )}
            <Button asChild variant="primary">
              <Link
                to="/contact"
                onClick={() => {
                  setModalOpen(false);
                }}
              >
                <span>{t('common.startProject')}</span>
                <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
              </Link>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
