import { useTranslation } from 'react-i18next';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { ServiceCard } from '@/components/sections/ServiceCard';
import { SERVICES_DATA } from '@/data/services';

export function ServicesSection() {
  const { t } = useTranslation();

  return (
    <section aria-labelledby="services-heading" className="py-16 lg:py-24">
      <div className="cx-container">
        <MotionReveal className="mb-12 flex flex-col gap-3 max-w-2xl">
          <span className="text-caption font-semibold text-accent-text">
            {t('services.eyebrow')}
          </span>
          <h2 id="services-heading" className="font-heading text-h1 text-fg">
            {t('services.title')}
          </h2>
          <p className="text-body text-fg-muted">{t('services.subtitle')}</p>
        </MotionReveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES_DATA.map((service, index) => (
            <MotionReveal key={service.slug} delay={index * 0.05} className="h-full">
              <ServiceCard service={service} />
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
