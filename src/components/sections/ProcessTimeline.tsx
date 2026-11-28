import { useTranslation } from 'react-i18next';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export function ProcessTimeline() {
  const { t } = useTranslation();
  const steps = t('process.steps', { returnObjects: true }) as ProcessStep[];

  return (
    <section aria-labelledby="process-heading" className="py-16 lg:py-24">
      <div className="cx-container">
        <MotionReveal className="mb-12 flex flex-col gap-3 max-w-2xl">
          <span className="text-caption font-semibold text-accent-text">
            {t('process.eyebrow')}
          </span>
          <h2 id="process-heading" className="font-heading text-h1 text-fg">
            {t('process.title')}
          </h2>
          <p className="text-body text-fg-muted">{t('process.subtitle')}</p>
        </MotionReveal>

        {/* Mobile vertical timeline / Desktop 5-column horizontal timeline */}
        <div className="relative">
          {/* Desktop horizontal connector */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-6 hidden h-px bg-border lg:block"
          />

          <ol className="relative flex flex-col gap-6 border-s border-border ps-6 lg:grid lg:grid-cols-5 lg:gap-4 lg:border-s-0 lg:ps-0">
            {steps.map((step, index) => {
              const isLaunch = index === 3;
              return (
                <li key={step.number} className="relative flex flex-col">
                  <MotionReveal delay={index * 0.05} className="flex h-full flex-col gap-4">
                    {/* Timeline node */}
                    <div className="relative z-10 flex items-center gap-3">
                      <span
                        className={cn(
                          'absolute -start-[37px] flex h-6 w-6 items-center justify-center rounded-full border text-[11px] font-bold lg:static lg:h-12 lg:w-12 lg:text-small',
                          isLaunch
                            ? 'border-accent bg-accent text-white shadow-raised'
                            : 'border-border bg-surface text-fg',
                        )}
                      >
                        {step.number}
                      </span>
                    </div>

                    <Card
                      cutCorner
                      className={cn(
                        'flex-1',
                        isLaunch
                          ? 'bg-ink-950 text-white border-ink-800 dark:bg-ink-800'
                          : '',
                      )}
                    >
                      <CardHeader className="pb-2">
                        <CardTitle className={isLaunch ? 'text-white' : undefined}>
                          {step.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p
                          className={cn(
                            'text-small leading-relaxed',
                            isLaunch ? 'text-ink-200' : 'text-fg-muted',
                          )}
                        >
                          {step.description}
                        </p>
                      </CardContent>
                    </Card>
                  </MotionReveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
