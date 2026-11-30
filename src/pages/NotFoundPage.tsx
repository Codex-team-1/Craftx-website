import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { PageHeroShell } from '@/components/backgrounds/PageHeroShell';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { Seo } from '@/components/seo/Seo';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <>
      <Seo
        title={`${t('notFound.code')} — ${t('notFound.title')} | CraftX Team`}
        description={t('notFound.subtitle')}
        noIndex
      />
      <PageHeroShell className="py-16 sm:py-24 lg:py-32">
        <SpotlightCard
          cutCorner
          borderBeam
          className="mx-auto max-w-lg p-8 text-center sm:p-12"
        >
          <div className="flex flex-col items-center gap-5">
            <Badge variant="accent">{t('notFound.code')}</Badge>
            <h1 className="font-heading text-h1 text-fg sm:text-display">{t('notFound.title')}</h1>
            <p className="text-body text-fg-muted">{t('notFound.subtitle')}</p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Button asChild>
                <Link to="/">
                  <ArrowLeft className="h-4 w-4 rtl-flip" aria-hidden="true" />
                  <span>{t('notFound.homeCta')}</span>
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/contact">{t('notFound.contactCta')}</Link>
              </Button>
            </div>
          </div>
        </SpotlightCard>
      </PageHeroShell>
    </>
  );
}
