import { MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SITE_CONFIG } from '@/config/site';
import { trackEvent } from '@/lib/analytics';

/**
 * Floating WhatsApp action button. Uses logical `end-6` so position mirrors automatically in RTL.
 */
export function FloatingWhatsApp() {
  const { t } = useTranslation();

  return (
    <a
      href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('common.whatsappAria')}
      onClick={() => {
        trackEvent('whatsapp_click', { location: 'floating_button' });
      }}
      className="fixed bottom-6 end-6 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-success p-3.5 text-white shadow-raised transition-transform duration-fast ease-craft hover:scale-105 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
