import { Suspense, lazy, useEffect } from 'react';
import { DirectionProvider } from '@radix-ui/react-direction';
import { MotionConfig } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { getDirection, type AppLanguage } from '@/i18n';
import {
  loadContactPage,
  loadNotFoundPage,
  loadProjectsPage,
  loadStyleguidePage,
  prefetchSecondaryRoutes,
} from '@/lib/prefetch';
import { HomePage } from '@/pages/HomePage';

const ProjectsPage = lazy(() =>
  loadProjectsPage().then((mod) => ({ default: mod.ProjectsPage })),
);
const ContactPage = lazy(() =>
  loadContactPage().then((mod) => ({ default: mod.ContactPage })),
);
const NotFoundPage = lazy(() =>
  loadNotFoundPage().then((mod) => ({ default: mod.NotFoundPage })),
);
const StyleguidePage = lazy(() =>
  loadStyleguidePage().then((mod) => ({ default: mod.StyleguidePage })),
);
const LazyToaster = lazy(() =>
  import('@/components/ui/sonner').then((mod) => ({ default: mod.Toaster })),
);

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      let attempts = 0;
      let timer: number;
      const tryScroll = () => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        attempts += 1;
        if (attempts < 12) {
          timer = window.setTimeout(tryScroll, 80);
        }
      };
      timer = window.setTimeout(tryScroll, 60);
      return () => {
        window.clearTimeout(timer);
      };
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [pathname, hash]);

  return null;
}

function PageFallback() {
  const { t } = useTranslation();
  return (
    <div
      role="status"
      aria-label={t('common.loading')}
      className="cx-container flex min-h-[60dvh] flex-col gap-6 py-14 lg:py-20"
    >
      <span className="sr-only">{t('common.loading')}</span>
      <div className="h-6 w-32 rounded-full bg-surface-muted/80 motion-safe:animate-pulse" />
      <div className="h-10 max-w-md rounded-control bg-surface-muted/80 motion-safe:animate-pulse" />
      <div className="h-5 max-w-xl rounded-control bg-surface-muted/60 motion-safe:animate-pulse" />
      <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="cx-cut-card h-48 border border-border/50 bg-bg-subtle/70 motion-safe:animate-pulse" />
        <div className="cx-cut-card h-48 border border-border/50 bg-bg-subtle/70 motion-safe:animate-pulse" />
      </div>
    </div>
  );
}

function AppShell() {
  const { i18n } = useTranslation();
  const activeLang = (i18n.resolvedLanguage ?? 'en') as AppLanguage;
  const dir = getDirection(activeLang);

  useEffect(() => {
    const idleCb = Reflect.get(window, 'requestIdleCallback') as
      | ((cb: () => void, opts?: { timeout: number }) => number)
      | undefined;
    const cancelIdle = Reflect.get(window, 'cancelIdleCallback') as
      | ((id: number) => void)
      | undefined;

    if (typeof idleCb === 'function') {
      const id = idleCb(prefetchSecondaryRoutes, { timeout: 2000 });
      return () => {
        if (typeof cancelIdle === 'function') {
          cancelIdle(id);
        }
      };
    }

    const timer = window.setTimeout(prefetchSecondaryRoutes, 1200);
    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <DirectionProvider dir={dir}>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ScrollHandler />
          <Layout>
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/styleguide" element={<StyleguidePage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </Layout>
          <Suspense fallback={null}>
            <LazyToaster />
          </Suspense>
        </BrowserRouter>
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
