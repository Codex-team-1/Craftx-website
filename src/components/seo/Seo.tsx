import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { SITE_CONFIG } from '@/config/site';

export interface SeoProps {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
  noIndex?: boolean;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

export function Seo({
  title,
  description,
  path = '/',
  ogImage = '/assets/og-cover.webp',
  noIndex = false,
  structuredData,
}: SeoProps) {
  const { i18n } = useTranslation();
  const lang = i18n.resolvedLanguage ?? 'en';
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${SITE_CONFIG.siteUrl}${normalizedPath}`;
  const ogImageUrl = ogImage.startsWith('http') ? ogImage : `${SITE_CONFIG.siteUrl}${ogImage}`;

  const localeMap: Record<string, string> = {
    en: 'en_US',
    fr: 'fr_DZ',
    ar: 'ar_DZ',
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:site_name" content={SITE_CONFIG.brandName} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:locale" content={localeMap[lang] ?? 'en_US'} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImageUrl} />

      {structuredData && (
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      )}
    </Helmet>
  );
}
