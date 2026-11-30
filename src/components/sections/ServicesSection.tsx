import { useTranslation } from 'react-i18next';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { ServiceCard } from '@/components/sections/ServiceCard';
import { Badge } from '@/components/ui/badge';
import { SERVICES_DATA } from '@/data/services';

export function ServicesSection() {
  const { t } = useTranslation();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 relative py-12 sm:py-16 lg:py-24"
    >
      <div className="cx-container">
        <MotionReveal className="mb-8 flex max-w-2xl flex-col items-start gap-3 sm:mb-12">
          <Badge variant="accent">{t('services.eyebrow')}</Badge>
          <h2 id="services-heading" className="font-heading text-h1 text-fg">
            {t('services.title')}
          </h2>
          <p className="text-body text-fg-muted">{t('services.subtitle')}</p>
        </MotionReveal>

        {/* Balanced 2x2 Modern Visual Feature Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {SERVICES_DATA.map((service, index) => (
            <MotionReveal key={service.slug} delay={index * 0.06} className="h-full">
              <ServiceCard service={service} />
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
