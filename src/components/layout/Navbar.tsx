import { useEffect, useState } from 'react';
import { LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { CraftXLogo } from '@/components/brand/CraftXLogo';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { MobileMenu, type NavItem } from '@/components/layout/MobileMenu';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { ScrollProgressBar } from '@/components/motion/ScrollProgressBar';
import { Button } from '@/components/ui/button';
import { trackEvent } from '@/lib/analytics';
import { prefetchRoute } from '@/lib/prefetch';
import { cn } from '@/lib/utils';

const LANDING_SECTION_IDS = ['services', 'portfolio', 'about'] as const;

export function Navbar() {
  const { t } = useTranslation();
  const location = useLocation();
  const prefersReduced = useReducedMotion() ?? false;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);

      if (location.pathname !== '/') {
        setActiveSection(null);
        return;
      }

      const viewportAnchor = 160;
      let current: string | null = null;
      for (const id of LANDING_SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= viewportAnchor && rect.bottom > viewportAnchor) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [location.pathname]);

  const navItems: NavItem[] = [
    { to: '/#services', sectionId: 'services', label: t('nav.services') },
    { to: '/#portfolio', sectionId: 'portfolio', label: t('nav.portfolio') },
    { to: '/#about', sectionId: 'about', label: t('nav.about') },
    { to: '/contact', label: t('nav.contact') },
  ];

  const handleNavClick = (item: NavItem) => {
    if (item.sectionId && location.pathname === '/') {
      const target = document.getElementById(item.sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full pt-[env(safe-area-inset-top)] transition-all duration-base ease-craft',
        scrolled
          ? 'cx-glass border-b shadow-raised'
          : 'border-b border-transparent bg-bg/75 backdrop-blur-md',
      )}
    >
      <div className="cx-container flex h-16 items-center justify-between gap-3 md:h-20 md:gap-4">
        <Link
          to="/"
          onClick={() => {
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          aria-label={t('meta.siteName')}
          className="inline-flex min-h-[44px] shrink-0 items-center rounded-[10px] py-2 transition-transform duration-fast hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40"
        >
          <CraftXLogo layout="inline" />
        </Link>

        {/* Glassmorphic floating nav pill with sliding Framer Motion layoutId indicator */}
        <LayoutGroup id="main-navbar-links">
          <nav
            aria-label="Main navigation"
            onMouseLeave={() => {
              setHoveredPath(null);
            }}
            className="hidden items-center gap-1 rounded-full border border-border/80 bg-bg-subtle/75 p-1 backdrop-blur-md lg:flex"
          >
            {navItems.map((item) => {
              const isActive = item.sectionId
                ? (location.pathname === '/' && activeSection === item.sectionId) ||
                  (item.sectionId === 'portfolio' && location.pathname.startsWith('/projects'))
                : location.pathname.startsWith(item.to);
              const isHovered = hoveredPath === item.to;

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => {
                    handleNavClick(item);
                  }}
                  onMouseEnter={() => {
                    setHoveredPath(item.to);
                    prefetchRoute(item.to);
                  }}
                  onFocus={() => {
                    prefetchRoute(item.to);
                  }}
                  className={cn(
                    'relative rounded-full px-4 py-1.5 text-small font-medium transition-colors duration-fast ease-craft',
                    'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40',
                    isActive ? 'font-semibold text-accent-text' : 'text-fg-muted hover:text-fg',
                  )}
                >
                  {isHovered && !isActive && !prefersReduced && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-surface/90 shadow-sm"
                    />
                  )}
                  {isActive && (
                    <motion.span
                      layoutId={prefersReduced ? undefined : 'nav-active-pill'}
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-accent-soft-border bg-accent-soft shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </LayoutGroup>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <LanguageSwitcher />
          <ThemeToggle className="hidden sm:inline-flex" />
          <div className="hidden items-center lg:flex">
            <Button asChild size="md">
              <Link
                to="/contact"
                onMouseEnter={() => {
                  prefetchRoute('/contact');
                }}
                onFocus={() => {
                  prefetchRoute('/contact');
                }}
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
            activeSection={activeSection}
            open={mobileOpen}
            onOpenChange={setMobileOpen}
          />
        </div>
      </div>

      <ScrollProgressBar />
    </header>
  );
}
