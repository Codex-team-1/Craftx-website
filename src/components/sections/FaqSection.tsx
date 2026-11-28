import { useTranslation } from 'react-i18next';
import { MotionReveal } from '@/components/motion/MotionReveal';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

interface FaqItem {
  question: string;
  answer: string;
}

export function FaqSection() {
  const { t } = useTranslation();
  const items = t('faq.items', { returnObjects: true }) as FaqItem[];

  return (
    <section aria-labelledby="faq-heading" className="pt-16 lg:pt-24">
      <div className="cx-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <MotionReveal className="flex flex-col gap-3 lg:col-span-4">
            <span className="text-caption font-semibold text-accent-text">
              {t('faq.eyebrow')}
            </span>
            <h2 id="faq-heading" className="font-heading text-h1 text-fg">
              {t('faq.title')}
            </h2>
          </MotionReveal>

          <MotionReveal delay={0.05} className="lg:col-span-8">
            <Accordion type="single" collapsible className="flex flex-col gap-3">
              {items.map((item, index) => (
                <AccordionItem key={item.question} value={`faq-${String(index)}`}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
