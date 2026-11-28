import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { MotionReveal } from '@/components/motion/MotionReveal';

interface ClientLogoItem {
  id: 'maibi' | 'foda';
  src: string;
  alt: string;
  to: string;
  heightClass: string;
}

const CLIENT_LOGOS: readonly ClientLogoItem[] = [
  {
    id: 'maibi',
    src: '/assets/clients/maibi.png',
    alt: 'Maibi',
    to: '/portfolio/maibi',
    heightClass: 'h-10 sm:h-12',
  },
  {
    id: 'foda',
    src: '/assets/clients/foda.png',
    alt: 'Foda',
    to: '/portfolio/foda',
    heightClass: 'h-8 sm:h-10',
  },
] as const;

const MARQUEE_SEQUENCE: readonly ClientLogoItem[] = [
  ...CLIENT_LOGOS,
  ...CLIENT_LOGOS,
  ...CLIENT_LOGOS,
  ...CLIENT_LOGOS,
];

function ClientLogoItemView({
  logo,
  isDuplicate = false,
}: {
  logo: ClientLogoItem;
  isDuplicate?: boolean;
}) {
  return (
    <Link
      to={logo.to}
      tabIndex={isDuplicate ? -1 : undefined}
      aria-hidden={isDuplicate || undefined}
      aria-label={isDuplicate ? undefined : logo.alt}
      className="group mx-8 inline-flex shrink-0 items-center justify-center py-2 transition-transform duration-base ease-craft hover:scale-105 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-xblue/40 rounded-[6px] sm:mx-12"
    >
      <img
        src={logo.src}
        alt={isDuplicate ? '' : logo.alt}
        width={180}
        height={48}
        loading="lazy"
        decoding="async"
        className={`${logo.heightClass} w-auto object-contain select-none`}
      />
    </Link>
  );
}

/**
 * Trusted clients strip featuring Maibi and Foda logos in their original colors,
 * without frames or descriptive text, in a continuous marquee slide.
 */
export function ClientsStrip() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="clients-strip-heading"
      className="border-b border-border bg-bg-subtle py-10 lg:py-12"
    >
      <div className="cx-container">
        <MotionReveal className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
          <div className="shrink-0 lg:w-56">
            <h2 id="clients-strip-heading" className="font-heading text-small font-bold text-fg">
              {t('clients.title')}
            </h2>
            <p className="mt-1 text-caption text-fg-muted">{t('clients.subtitle')}</p>
          </div>

          <div
            dir="ltr"
            className="cx-marquee-group cx-marquee-mask relative min-w-0 flex-1 overflow-hidden py-1"
          >
            <div className="cx-marquee-track">
              <div className="flex shrink-0 items-center">
                {MARQUEE_SEQUENCE.map((logo, index) => (
                  <ClientLogoItemView key={`primary-${logo.id}-${String(index)}`} logo={logo} />
                ))}
              </div>
              <div className="flex shrink-0 items-center" aria-hidden="true">
                {MARQUEE_SEQUENCE.map((logo, index) => (
                  <ClientLogoItemView
                    key={`dup-${logo.id}-${String(index)}`}
                    logo={logo}
                    isDuplicate
                  />
                ))}
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
