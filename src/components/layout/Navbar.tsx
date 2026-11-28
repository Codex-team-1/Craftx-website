import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { CraftXLogo } from '@/components/brand/CraftXLogo';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { MobileMenu, type NavItem } from '@/components/layout/MobileMenu';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { Button } from '@/components/ui/button';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export function Navbar() {
  const { t } = useTranslation();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const navItems: NavItem[] = [
    { to: '/services', label: t('nav.services') },
    { to: '/portfolio', label: t('nav.portfolio') },
    { to: '/about', label: t('nav.about') },
    { to: '/contact', label: t('nav.contact') },
  ];

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-base ease-craft',
        scrolled
          ? 'border-b border-border bg-bg/92 shadow-raised backdrop-blur-md'
          : 'border-b border-transparent bg-bg/80 backdrop-blur-sm',
      )}
    >
      <div className="cx-container flex h-20 items-center justify-between gap-4">
        <Link
          to="/"
          aria-label={t('meta.siteName')}
          className="inline-flex shrink-0 items-center rounded-[8px] py-1 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40"
        >
          <CraftXLogo layout="inline" />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  'rounded-control px-4 py-2 text-small font-medium transition-colors duration-fast ease-craft',
                  'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40',
                  isActive
                    ? 'bg-accent-soft text-accent-text font-semibold'
                    : 'text-fg-muted hover:bg-bg-subtle hover:text-fg',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-2.5 lg:flex">
            <LanguageSwitcher />
            <ThemeToggle />
            <Button asChild size="md">
              <Link
                to="/contact"
                onClick={() => {
                  trackEvent('cta_click', { location: 'navbar' });
                }}
              >
                {t('nav.cta')}
              </Link>
            </Button>
          </div>

          <MobileMenu
            items={navItems}
            currentPath={location.pathname}
            open={mobileOpen}
            onOpenChange={setMobileOpen}
          />
        </div>
      </div>
    </header>
  );
}
