import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { TestimonialCard } from '@/components/sections/TestimonialCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
}

/**
 * Swipeable testimonials row on mobile (CSS scroll-snap) and 3-column Spotlight grid on desktop.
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
    <section aria-labelledby="testimonials-heading" className="py-12 sm:py-16 lg:py-24">
      <div className="cx-container">
        <MotionReveal className="mb-8 flex flex-col justify-between gap-6 sm:mb-10 sm:flex-row sm:items-end">
          <div className="flex max-w-xl flex-col items-start gap-3">
            <Badge variant="accent">{t('testimonials.eyebrow')}</Badge>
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
            const containerRect = container.getBoundingClientRect();
            const startEdge = isRtl ? containerRect.right : containerRect.left;
            let closestIdx = 0;
            let closestDist = Number.POSITIVE_INFINITY;
            for (let i = 0; i < container.children.length; i += 1) {
              const child = container.children.item(i) as HTMLElement | null;
              if (!child) continue;
              const childRect = child.getBoundingClientRect();
              const childEdge = isRtl ? childRect.right : childRect.left;
              const dist = Math.abs(childEdge - startEdge);
              if (dist < closestDist) {
                closestDist = dist;
                closestIdx = i;
              }
            }
            setActiveIndex(Math.min(items.length - 1, Math.max(0, closestIdx)));
          }}
          className="cx-no-scrollbar -my-4 flex snap-x snap-mandatory gap-4 overflow-x-auto py-4 sm:gap-6 lg:my-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:py-0"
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
