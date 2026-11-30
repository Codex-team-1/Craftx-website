import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { DottedGlowBackground } from '@/components/backgrounds/DottedGlowBackground';
import { CraftXLogo } from '@/components/brand/CraftXLogo';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { SITE_CONFIG } from '@/config/site';

export function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-ink-800 bg-ink-950 text-white">
      <DottedGlowBackground dotColorClass="rgba(138, 168, 255, 0.14)" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-xblue/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 start-1/2 h-48 w-[520px] -translate-x-1/2 rtl:translate-x-1/2 rounded-full bg-brand-xblue/15 blur-[90px]"
      />

      <div className="cx-container relative z-10 pt-12 pb-[calc(3rem+env(safe-area-inset-bottom))] sm:pt-16 sm:pb-[calc(4rem+env(safe-area-inset-bottom))]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand column */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Link
              to="/"
              aria-label={t('meta.siteName')}
              className="inline-flex min-h-[44px] w-fit items-center rounded-[10px] py-2 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40"
            >
              <CraftXLogo variant="reverse" layout="inline" />
            </Link>
            <p className="max-w-sm text-small text-ink-200 leading-relaxed">
              {t('footer.tagline')}
            </p>
          </div>

          {/* Navigation links */}
          <div className="flex flex-col gap-3 lg:col-span-2">
            <h2 className="font-heading text-small font-bold text-white">
              {t('footer.navigationTitle')}
            </h2>
            <ul className="flex flex-col gap-0.5 text-small text-ink-200">
              <li>
                <Link to="/" className="inline-flex min-h-[44px] min-w-[44px] items-center py-1.5 transition-colors hover:text-white active:text-white">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/#portfolio" className="inline-flex min-h-[44px] min-w-[44px] items-center py-1.5 transition-colors hover:text-white active:text-white">
                  {t('nav.portfolio')}
                </Link>
              </li>
              <li>
                <Link to="/#about" className="inline-flex min-h-[44px] min-w-[44px] items-center py-1.5 transition-colors hover:text-white active:text-white">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="inline-flex min-h-[44px] min-w-[44px] items-center py-1.5 transition-colors hover:text-white active:text-white">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services links */}
          <div className="flex flex-col gap-3 lg:col-span-2">
            <h2 className="font-heading text-small font-bold text-white">
              {t('footer.servicesTitle')}
            </h2>
            <ul className="flex flex-col gap-0.5 text-small text-ink-200">
              <li>
                <Link to="/#services" className="inline-flex min-h-[44px] min-w-[44px] items-center py-1.5 transition-colors hover:text-white active:text-white">
                  {t('footer.servicesLinks.web')}
                </Link>
              </li>
              <li>
                <Link to="/#services" className="inline-flex min-h-[44px] min-w-[44px] items-center py-1.5 transition-colors hover:text-white active:text-white">
                  {t('footer.servicesLinks.mobile')}
                </Link>
              </li>
              <li>
                <Link to="/#services" className="inline-flex min-h-[44px] min-w-[44px] items-center py-1.5 transition-colors hover:text-white active:text-white">
                  {t('footer.servicesLinks.uiux')}
                </Link>
              </li>
              <li>
                <Link to="/#services" className="inline-flex min-h-[44px] min-w-[44px] items-center py-1.5 transition-colors hover:text-white active:text-white">
                  {t('footer.servicesLinks.branding')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="flex flex-col gap-3 lg:col-span-3">
            <h2 className="font-heading text-small font-bold text-white">
              {t('footer.contactTitle')}
            </h2>
            <ul className="flex flex-col gap-0.5 text-small text-ink-200">
              <li className="flex min-h-[44px] items-center gap-2.5 py-1.5">
                <MapPin className="h-4 w-4 shrink-0 text-xblue" aria-hidden="true" />
                <span>{t('footer.locationLabel')}</span>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2.5 py-1.5 transition-colors hover:text-white active:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-xblue" aria-hidden="true" />
                  <span dir="ltr">{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`}
                  className="inline-flex min-h-[44px] items-center gap-2.5 py-1.5 transition-colors hover:text-white active:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-xblue" aria-hidden="true" />
                  <span dir="ltr">{SITE_CONFIG.phone}</span>
                </a>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-2 pt-2 text-caption text-ink-200">
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 rounded-[8px] border border-ink-800 bg-ink-800/40 px-3 py-2.5 transition-all hover:-translate-y-0.5 hover:border-xblue hover:text-white active:scale-[0.98]"
              >
                <span>Instagram</span>
                <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 rounded-[8px] border border-ink-800 bg-ink-800/40 px-3 py-2.5 transition-all hover:-translate-y-0.5 hover:border-xblue hover:text-white active:scale-[0.98]"
              >
                <span>Facebook</span>
                <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 rounded-[8px] border border-ink-800 bg-ink-800/40 px-3 py-2.5 transition-all hover:-translate-y-0.5 hover:border-xblue hover:text-white active:scale-[0.98]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-ink-800 pt-8 text-caption text-ink-400 sm:mt-12 sm:flex-row sm:items-center">
          <p>{t('footer.copyright', { year: currentYear })}</p>
          <div className="flex flex-wrap items-center gap-3">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
