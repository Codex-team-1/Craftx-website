import { Mail, MapPin, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { CraftXLogo } from '@/components/brand/CraftXLogo';
import { SITE_CONFIG } from '@/config/site';

export function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-ink-950 text-white">
      <div className="cx-container py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Link
              to="/"
              aria-label={t('meta.siteName')}
              className="inline-flex w-fit items-center rounded-[8px] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40"
            >
              <CraftXLogo variant="reverse" layout="inline" />
            </Link>
            <p className="max-w-sm text-small text-ink-200 leading-relaxed">
              {t('footer.tagline')}
            </p>
            <p className="text-caption text-ink-400">{t('footer.languagesNote')}</p>
          </div>

          {/* Navigation links */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            <h2 className="font-heading text-small font-bold text-white">
              {t('footer.navigationTitle')}
            </h2>
            <ul className="flex flex-col gap-2.5 text-small text-ink-200">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="transition-colors hover:text-white">
                  {t('nav.portfolio')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services links */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            <h2 className="font-heading text-small font-bold text-white">
              {t('footer.servicesTitle')}
            </h2>
            <ul className="flex flex-col gap-2.5 text-small text-ink-200">
              <li>
                <Link to="/services/web-development" className="transition-colors hover:text-white">
                  {t('footer.servicesLinks.web')}
                </Link>
              </li>
              <li>
                <Link to="/services/mobile-apps" className="transition-colors hover:text-white">
                  {t('footer.servicesLinks.mobile')}
                </Link>
              </li>
              <li>
                <Link to="/services/ui-ux-design" className="transition-colors hover:text-white">
                  {t('footer.servicesLinks.uiux')}
                </Link>
              </li>
              <li>
                <Link to="/services/branding" className="transition-colors hover:text-white">
                  {t('footer.servicesLinks.branding')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="flex flex-col gap-4 lg:col-span-3">
            <h2 className="font-heading text-small font-bold text-white">
              {t('footer.contactTitle')}
            </h2>
            <ul className="flex flex-col gap-3 text-small text-ink-200">
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-xblue" aria-hidden="true" />
                <span>{t('footer.locationLabel')}</span>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-xblue" aria-hidden="true" />
                  <span dir="ltr">{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-xblue" aria-hidden="true" />
                  <span dir="ltr">{SITE_CONFIG.phone}</span>
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-3 pt-1 text-caption text-ink-200">
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[8px] border border-ink-800 px-3 py-1.5 transition-colors hover:border-xblue hover:text-white"
              >
                Instagram
              </a>
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[8px] border border-ink-800 px-3 py-1.5 transition-colors hover:border-xblue hover:text-white"
              >
                Facebook
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[8px] border border-ink-800 px-3 py-1.5 transition-colors hover:border-xblue hover:text-white"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ink-800 pt-8 text-caption text-ink-400 sm:flex-row sm:items-center">
          <p>{t('footer.copyright', { year: currentYear })}</p>
          <Link to="/styleguide" className="transition-colors hover:text-ink-200">
            {t('footer.styleguideLink')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
