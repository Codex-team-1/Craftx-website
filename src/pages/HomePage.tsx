import { useTranslation } from 'react-i18next';
import { AboutPreviewSection } from '@/components/sections/AboutPreviewSection';
import { ClientsStrip } from '@/components/sections/ClientsStrip';
import { CTABanner } from '@/components/sections/CTABanner';
import { FaqSection } from '@/components/sections/FaqSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { PortfolioSection } from '@/components/sections/PortfolioSection';
import { PricingSection } from '@/components/sections/PricingSection';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { Seo } from '@/components/seo/Seo';
import { SITE_CONFIG } from '@/config/site';

export function HomePage() {
  const { t } = useTranslation();

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
      email: SITE_CONFIG.email,
      foundingDate: String(SITE_CONFIG.foundingYear),
      sameAs: [
        SITE_CONFIG.socials.instagram,
        SITE_CONFIG.socials.facebook,
        SITE_CONFIG.socials.linkedin,
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
      telephone: SITE_CONFIG.phone,
      email: SITE_CONFIG.email,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Algiers',
        addressCountry: 'DZ',
      },
      areaServed: 'DZ',
      priceRange: 'DZD',
    },
  ];

  return (
    <>
      <Seo
        title={t('meta.defaultTitle')}
        description={t('meta.defaultDescription')}
        path="/"
        structuredData={structuredData}
      />

      <HeroSection />
      <ClientsStrip />
      <ServicesSection />
      <PortfolioSection />
      <ProcessTimeline />
      <AboutPreviewSection />
      <TestimonialsSection />
      <PricingSection />
      <FaqSection />
      <CTABanner />
    </>
  );
}
