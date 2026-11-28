import { Suspense, lazy, useEffect } from 'react';
import { DirectionProvider } from '@radix-ui/react-direction';
import { MotionConfig } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { getDirection, type AppLanguage } from '@/i18n';

const HomePage = lazy(() =>
  import('@/pages/HomePage').then((mod) => ({ default: mod.HomePage })),
);
const ServicesPage = lazy(() =>
  import('@/pages/ServicesPage').then((mod) => ({ default: mod.ServicesPage })),
);
const ServiceDetailPage = lazy(() =>
  import('@/pages/ServicesPage').then((mod) => ({ default: mod.ServiceDetailPage })),
);
const PortfolioPage = lazy(() =>
  import('@/pages/PortfolioPage').then((mod) => ({ default: mod.PortfolioPage })),
);
const CaseStudyPage = lazy(() =>
  import('@/pages/PortfolioPage').then((mod) => ({ default: mod.CaseStudyPage })),
);
const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((mod) => ({ default: mod.AboutPage })),
);
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((mod) => ({ default: mod.ContactPage })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((mod) => ({ default: mod.NotFoundPage })),
);
const StyleguidePage = lazy(() =>
  import('@/pages/StyleguidePage').then((mod) => ({ default: mod.StyleguidePage })),
);

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function PageFallback() {
  const { t } = useTranslation();
  return (
    <div className="cx-container py-24 text-center text-small text-fg-muted">
      {t('common.loading')}
    </div>
  );
}

function AppShell() {
  const { i18n } = useTranslation();
  const activeLang = (i18n.resolvedLanguage ?? 'en') as AppLanguage;
  const dir = getDirection(activeLang);

  return (
    <DirectionProvider dir={dir}>
      <MotionConfig reducedMotion="user">
        <TooltipProvider delayDuration={200}>
          <BrowserRouter>
            <ScrollToTop />
            <Layout>
              <Suspense fallback={<PageFallback />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="/services/:slug" element={<ServiceDetailPage />} />
                  <Route path="/portfolio" element={<PortfolioPage />} />
                  <Route path="/portfolio/:slug" element={<CaseStudyPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/styleguide" element={<StyleguidePage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </Layout>
            <Toaster />
          </BrowserRouter>
        </TooltipProvider>
      </MotionConfig>
    </DirectionProvider>
  );
}

export function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <AppShell />
      </ThemeProvider>
    </HelmetProvider>
  );
}
