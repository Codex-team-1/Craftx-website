import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ProjectPreviewArtwork } from '@/components/sections/ProjectPreviewArtwork';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { SmartImage } from '@/components/ui/smart-image';
import type { ProjectItem } from '@/data/projects';
import { cn } from '@/lib/utils';

export interface PortfolioCardProps {
  project: ProjectItem;
  className?: string;
}

export function PortfolioCard({ project, className }: PortfolioCardProps) {
  const { t } = useTranslation();
  const title = t(`portfolio.items.${project.slug}.title`);
  const summary = t(`portfolio.items.${project.slug}.summary`);
  const categoryLabel = t(`portfolio.categories.${project.category}`);

  return (
    <Card
      cutCorner
      className={cn(
        'group flex h-full flex-col justify-between overflow-hidden hover:-translate-y-0.5 hover:border-ink-400/70 hover:shadow-raised',
        className,
      )}
    >
      <div>
        <div className="p-4 pb-0">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-control border border-border bg-bg-subtle">
            <SmartImage
              src={project.coverImage}
              alt={`${title} — ${categoryLabel}`}
              width={640}
              height={400}
              fallbackLabel={title}
              fallbackNode={<ProjectPreviewArtwork slug={project.slug} variant="cover" />}
              className="transition-transform duration-slow ease-craft group-hover:scale-[1.03]"
            />
          </div>
        </div>

        <CardHeader className="gap-2.5 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-caption font-semibold text-accent-text">{categoryLabel}</span>
            <Badge variant={project.isConcept ? 'warning' : 'success'}>
              {project.isConcept ? t('common.conceptBadge') : t('common.deliveredBadge')}
            </Badge>
          </div>
          <CardTitle>{title}</CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-small text-fg-muted leading-relaxed">{summary}</p>
        </CardContent>
      </div>

      <CardFooter>
        <Link
          to={`/portfolio/${project.slug}`}
          className="inline-flex items-center gap-2 text-small font-semibold text-accent-text transition-colors hover:text-accent-hover focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40 rounded-[6px]"
        >
          <span>{t('common.viewCaseStudy')}</span>
          <ArrowRight
            className="h-4 w-4 rtl-flip transition-transform duration-fast group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </CardFooter>
    </Card>
  );
}
