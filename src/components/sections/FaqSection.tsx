import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { FaqQuestionLottie } from '@/components/lottie/LottieScenes';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface FaqItem {
  question: string;
  answer: string;
}

export function FaqSection() {
  const { t } = useTranslation();
  const items = t('faq.items', { returnObjects: true }) as FaqItem[];

  return (
    <section aria-labelledby="faq-heading" className="pt-12 sm:pt-16 lg:pt-24">
      <div className="cx-container">
        {/* Main Section Title Above */}
        <MotionReveal className="mb-8 flex max-w-2xl flex-col items-start gap-3 sm:mb-10">
          <Badge variant="accent">{t('faq.eyebrow')}</Badge>
          <h2 id="faq-heading" className="font-heading text-h1 text-fg">
            {t('faq.title')}
          </h2>
        </MotionReveal>

        {/* Two Sides Aligned Next to Each Other */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-4">
            <SpotlightCard cutCorner className="w-full">
              <div className="border-b border-border/70 bg-bg-subtle/60 px-5 py-4">
                <FaqQuestionLottie className="h-28 w-full" />
              </div>
              <div className="flex flex-col gap-4 p-5">
                <p className="text-small text-fg-muted leading-relaxed">
                  {t('contact.directSubtitle')}
                </p>
                <Button asChild variant="outline" className="w-full justify-between">
                  <Link to="/contact">
                    <span>{t('notFound.contactCta')}</span>
                    <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </SpotlightCard>
          </MotionReveal>

          <MotionReveal delay={0.05} className="lg:col-span-8">
            <Accordion type="single" collapsible className="flex flex-col gap-3">
              {items.map((item, index) => (
                <AccordionItem key={item.question} value={`faq-${String(index)}`}>
                  <AccordionTrigger className="px-6 py-4">
                    <span className="flex items-center gap-3">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft font-mono text-[11px] font-bold text-accent-text">
                        0{String(index + 1)}
                      </span>
                      <span>{item.question}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-5">
                    <p className="ps-9 text-small leading-relaxed text-fg-muted sm:text-body">
                      {item.answer}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
