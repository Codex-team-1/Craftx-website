import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Footer } from '@/components/layout/Footer';
import { MobileActionBar } from '@/components/layout/MobileActionBar';
import { Navbar } from '@/components/layout/Navbar';

export interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip bg-bg text-fg">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-control focus:bg-accent focus:px-4 focus:py-2 focus:text-small focus:font-medium focus:text-white focus:shadow-raised"
      >
        {t('common.skipToContent')}
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
        <MobileActionBar />
      </main>
      <Footer />
    </div>
  );
}
