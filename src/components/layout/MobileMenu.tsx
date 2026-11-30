import { Menu } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { CraftXLogo } from '@/components/brand/CraftXLogo';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export interface NavItem {
  to: string;
  sectionId?: string;
  label: string;
}

export interface MobileMenuProps {
  items: NavItem[];
  currentPath: string;
  activeSection?: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileMenu({
  items,
  currentPath,
  activeSection = null,
  open,
  onOpenChange,
}: MobileMenuProps) {
  const { t } = useTranslation();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label={t('common.menuOpen')}
          className="lg:hidden"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="end"
        closeLabel={t('common.menuClose')}
        className="flex flex-col justify-between"
      >
        <div className="flex flex-col gap-6">
          <SheetHeader>
            <SheetTitle className="sr-only">{t('meta.siteName')}</SheetTitle>
            <Link
              to="/"
              onClick={() => {
                onOpenChange(false);
              }}
              className="inline-flex min-h-[44px] w-fit items-center rounded-[8px] py-2 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40"
            >
              <CraftXLogo layout="inline" />
            </Link>
          </SheetHeader>

          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {items.map((item) => {
              const isActive = item.sectionId
                ? (currentPath === '/' && activeSection === item.sectionId) ||
                  (item.sectionId === 'portfolio' && currentPath.startsWith('/projects'))
                : item.to === '/'
                  ? currentPath === '/'
                  : currentPath.startsWith(item.to);

              return (
                <SheetClose asChild key={item.to}>
                  <Link
                    to={item.to}
                    onClick={() => {
                      if (item.sectionId && currentPath === '/') {
                        const target = document.getElementById(item.sectionId);
                        if (target) {
                          window.setTimeout(() => {
                            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }, 80);
                        }
                      }
                    }}
                    className={cn(
                      'flex items-center rounded-control px-4 py-3 text-body font-medium transition-colors duration-fast ease-craft',
                      isActive
                        ? 'bg-accent-soft font-semibold text-accent-text'
                        : 'text-fg hover:bg-bg-subtle',
                    )}
                  >
                    {item.label}
                  </Link>
                </SheetClose>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-4 border-t border-border pt-6">
          <div className="flex items-center justify-between gap-3">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
          <SheetClose asChild>
            <Button asChild size="lg" className="w-full">
              <Link
                to="/contact"
                onClick={() => {
                  trackEvent('cta_click', { location: 'mobile_menu' });
                }}
              >
                {t('nav.cta')}
              </Link>
            </Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
