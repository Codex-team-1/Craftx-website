import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { TestimonialCard } from '@/components/sections/TestimonialCard';
import { Button } from '@/components/ui/button';

interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
}

/**
 * Swipeable testimonials row on mobile (CSS scroll-snap, zero auto-scroll)
 * and clean 3-column grid on desktop, with keyboard-accessible prev/next buttons.
 */
export function TestimonialsSection() {
  const { t, i18n } = useTranslation();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const items = t('testimonials.items', { returnObjects: true }) as TestimonialItem[];

  const scrollToCard = (direction: -1 | 1) => {
    const nextIndex = Math.max(0, Math.min(items.length - 1, activeIndex + direction));
    setActiveIndex(nextIndex);
    const track = trackRef.current;
    if (!track) {
      return;
    }
    const card = track.children.item(nextIndex) as HTMLElement | null;
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
    }
  };

  const isRtl = i18n.dir() === 'rtl';

  return (
    <section aria-labelledby="testimonials-heading" className="py-16 lg:py-24">
      <div className="cx-container">
        <MotionReveal className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl flex flex-col gap-3">
            <span className="text-caption font-semibold text-accent-text">
              {t('testimonials.eyebrow')}
            </span>
            <h2 id="testimonials-heading" className="font-heading text-h1 text-fg">
              {t('testimonials.title')}
            </h2>
            <p className="text-caption text-fg-muted lg:hidden">{t('testimonials.swipeHint')}</p>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label={t('testimonials.prevAria')}
              onClick={() => {
                scrollToCard(-1);
              }}
              disabled={activeIndex === 0}
            >
              {isRtl ? (
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label={t('testimonials.nextAria')}
              onClick={() => {
                scrollToCard(1);
              }}
              disabled={activeIndex === items.length - 1}
            >
              {isRtl ? (
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              )}
            </Button>
          </div>
        </MotionReveal>

        <div
          ref={trackRef}
          onScroll={(event) => {
            const container = event.currentTarget;
            if (container.clientWidth > 0) {
              const approx = Math.round(
                Math.abs(container.scrollLeft) / (container.clientWidth * 0.85),
              );
              setActiveIndex(Math.min(items.length - 1, Math.max(0, approx)));
            }
          }}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0"
        >
          {items.map((item, index) => (
            <MotionReveal
              key={item.author}
              delay={index * 0.05}
              className="w-[86%] shrink-0 snap-start sm:w-[70%] lg:w-auto"
            >
              <TestimonialCard
                quote={item.quote}
                author={item.author}
                role={item.role}
              />
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
