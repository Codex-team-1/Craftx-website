import { ArrowLeft, ArrowRight, Check, Clock, Coins } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, Navigate, useParams } from 'react-router-dom';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { CTABanner } from '@/components/sections/CTABanner';
import { PortfolioCard } from '@/components/sections/PortfolioCard';
import { ServiceCard } from '@/components/sections/ServiceCard';
import { Seo } from '@/components/seo/Seo';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PROJECTS_DATA } from '@/data/projects';
import { getServiceBySlug, SERVICES_DATA } from '@/data/services';
import { trackEvent } from '@/lib/analytics';

export function ServicesPage() {
  const { t } = useTranslation();

  return (
    <>
      <Seo
        title={`${t('nav.services')} | CraftX Team`}
        description={t('services.overviewSubtitle')}
        path="/services"
      />

      <section className="border-b border-border bg-bg-subtle py-16 lg:py-20">
        <div className="cx-container">
          <MotionReveal className="max-w-3xl flex flex-col gap-4">
            <span className="text-caption font-semibold text-accent-text">
              {t('services.eyebrow')}
            </span>
            <h1 className="font-heading text-h1 text-fg sm:text-display">
              {t('services.overviewTitle')}
            </h1>
            <p className="text-body text-fg-muted sm:text-lg">{t('services.overviewSubtitle')}</p>
          </MotionReveal>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="cx-container">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICES_DATA.map((service, index) => (
              <MotionReveal key={service.slug} delay={index * 0.05} className="h-full">
                <ServiceCard service={service} />
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

export function ServiceDetailPage() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const service = getServiceBySlug(slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const title = t(`services.items.${service.slug}.title`);
  const headline = t(`services.items.${service.slug}.headline`);
  const overview = t(`services.items.${service.slug}.overview`);
  const idealFor = t(`services.items.${service.slug}.idealFor`);
  const deliverables = t(`services.items.${service.slug}.deliverables`, {
    returnObjects: true,
  }) as string[];

  const relatedProjects = PROJECTS_DATA.filter((project) =>
    service.relatedProjects.includes(project.slug),
  );

  return (
    <>
      <Seo
        title={`${title} | CraftX Team`}
        description={overview}
        path={`/services/${service.slug}`}
      />

      <section className="border-b border-border bg-bg-subtle py-14 lg:py-20">
        <div className="cx-container">
          <MotionReveal className="flex flex-col items-start gap-5 max-w-3xl">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-small font-medium text-fg-muted transition-colors hover:text-fg"
            >
              <ArrowLeft className="h-4 w-4 rtl-flip" aria-hidden="true" />
              <span>{t('common.allServices')}</span>
            </Link>

            <Badge variant="accent">
              {service.number} · {title}
            </Badge>
            <h1 className="font-heading text-h1 text-fg sm:text-display">{headline}</h1>
            <p className="text-body text-fg-muted sm:text-lg leading-relaxed">{overview}</p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild size="lg">
                <Link
                  to={`/contact?service=${service.slug}`}
                  onClick={() => {
                    trackEvent('cta_click', { location: 'service_detail', service: service.slug });
                  }}
                >
                  <span>{t('common.startProject')}</span>
                  <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </MotionReveal>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="cx-container grid grid-cols-1 gap-8 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-7">
            <Card cutCorner className="p-6 sm:p-8">
              <CardHeader className="p-0 pb-6">
                <CardTitle>{t('services.deliverablesTitle')}</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="flex flex-col gap-4">
                  {deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-body text-fg">
                      <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </MotionReveal>

          <MotionReveal delay={0.08} className="flex flex-col gap-6 lg:col-span-5">
            <Card className="p-6 flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" />
                <div>
                  <p className="text-caption font-semibold text-fg-muted">
                    {t('services.timelineLabel')}
                  </p>
                  <p className="font-heading text-h3 text-fg">
                    {service.timelineWeeks} {t('common.weeks')}
                  </p>
                </div>
              </div>

              <div className="border-t border-border pt-5 flex items-start gap-3">
                <Coins className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" />
                <div>
                  <p className="text-caption font-semibold text-fg-muted">
                    {t('services.investmentLabel')}
                  </p>
                  <p className="font-heading text-h3 text-fg">
                    <span dir="ltr">{service.startingPriceDzd}</span> {t('common.dzd')}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="font-heading text-h3 text-fg">{t('services.idealForTitle')}</h2>
              <p className="mt-2 text-small text-fg-muted leading-relaxed">{idealFor}</p>
            </Card>
          </MotionReveal>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="border-t border-border bg-bg-subtle py-16">
          <div className="cx-container">
            <h2 className="mb-8 font-heading text-h2 text-fg">
              {t('services.relatedWorkTitle')}
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {relatedProjects.map((project) => (
                <PortfolioCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABanner />
    </>
  );
}
