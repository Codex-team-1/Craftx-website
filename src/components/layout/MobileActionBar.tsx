import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { SITE_CONFIG } from '@/config/site';
import { trackEvent } from '@/lib/analytics';
import { prefetchRoute } from '@/lib/prefetch';

/**
 * Compact sticky mobile bottom bar providing 1-tap access to primary project brief CTA,
 * WhatsApp chat, and phone call while scrolling. Uses sticky positioning inside <main>
 * so it rests naturally above the footer without obscuring footer or bottom content.
 */
export function MobileActionBar() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  if (pathname.startsWith('/contact') || pathname.startsWith('/styleguide')) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label={t('contact.directTitle')}
      className="cx-glass sticky bottom-0 z-30 border-t pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-6px_24px_rgba(15,23,41,0.08)] dark:shadow-[0_-8px_28px_rgba(0,0,0,0.35)] md:hidden"
    >
      <div className="cx-container flex items-center gap-1.5 min-[360px]:gap-2">
        <Button
          asChild
          variant="primary"
          size="md"
          className="min-w-0 flex-1 gap-1.5 px-2.5 text-[13px] min-[360px]:gap-2 min-[360px]:px-4 min-[360px]:text-small"
        >
          <Link
            to="/contact"
            onMouseEnter={() => {
              prefetchRoute('/contact');
            }}
            onFocus={() => {
              prefetchRoute('/contact');
            }}
            onClick={() => {
              trackEvent('cta_click', { location: 'mobile_sticky_bar' });
            }}
          >
            <span className="truncate">{t('hero.primaryCta')}</span>
            <ArrowRight className="h-4 w-4 shrink-0 rtl-flip" aria-hidden="true" />
          </Link>
        </Button>

        <Button
          asChild
          variant="outline"
          size="icon"
          aria-label={t('common.whatsappAria')}
          title={t('common.whatsappAria')}
          className="shrink-0"
        >
          <a
            href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackEvent('whatsapp_click', { location: 'mobile_sticky_bar' });
            }}
          >
            <MessageCircle className="h-5 w-5 text-accent-text" aria-hidden="true" />
          </a>
        </Button>

        <Button
          asChild
          variant="outline"
          size="icon"
          aria-label={t('contact.phoneButton')}
          title={t('contact.phoneButton')}
          className="shrink-0"
        >
          <a href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`}>
            <Phone className="h-5 w-5 text-accent-text" aria-hidden="true" />
          </a>
        </Button>
      </div>
    </div>
  );
}
