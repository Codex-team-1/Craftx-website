import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AnimatedCodeIcon,
  AnimatedCompassIcon,
  AnimatedPenToolIcon,
  AnimatedRocketIcon,
  AnimatedShieldCheckIcon,
} from '@/components/icons/AnimatedIcons';
import { DuotoneIconBadge } from '@/components/icons/DuotoneIconBadge';
import { ProcessStepLottie } from '@/components/lottie/LottieScenes';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { Badge } from '@/components/ui/badge';
import { CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

const STEP_ICONS = [
  AnimatedCompassIcon,
  AnimatedPenToolIcon,
  AnimatedCodeIcon,
  AnimatedRocketIcon,
  AnimatedShieldCheckIcon,
] as const;

/**
 * Balanced 5-step process timeline where every phase carries equal visual weight,
 * pairing animated duotone icons with IconScout-inspired mini Lottie animations.
 */
export function ProcessTimeline() {
  const { t } = useTranslation();
  const steps = t('process.steps', { returnObjects: true }) as ProcessStep[];
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="scroll-mt-20 relative py-12 sm:py-16 lg:py-24"
    >
      <div className="cx-container">
        <MotionReveal className="mb-8 flex max-w-2xl flex-col items-start gap-3 sm:mb-12">
          <Badge variant="accent">{t('process.eyebrow')}</Badge>
          <h2 id="process-heading" className="font-heading text-h1 text-fg">
            {t('process.title')}
          </h2>
          <p className="text-body text-fg-muted">{t('process.subtitle')}</p>
        </MotionReveal>

        {/* Mobile vertical timeline / Desktop 5-column uniform timeline */}
        <div className="relative">
          {/* Desktop horizontal subtle connector */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-6 hidden h-px bg-border lg:block"
          />

          <ol className="relative ms-3 flex flex-col gap-6 border-s border-border ps-6 lg:ms-0 lg:grid lg:grid-cols-5 lg:gap-4 lg:border-s-0 lg:ps-0">
            {steps.map((step, index) => {
              const StepIcon = STEP_ICONS[index] ?? AnimatedCompassIcon;
              const isHovered = hoveredStep === index;

              return (
                <li key={step.number} className="relative flex flex-col">
                  <MotionReveal delay={index * 0.05} className="flex h-full flex-col gap-4">
                    {/* Timeline node */}
                    <div className="relative z-10 flex items-center gap-3">
                      <span className="absolute -start-[37px] flex h-6 w-6 items-center justify-center rounded-full border border-border bg-surface text-[11px] font-bold text-fg transition-colors duration-base lg:static lg:h-12 lg:w-12 lg:text-small">
                        {step.number}
                      </span>
                    </div>

                    <SpotlightCard
                      cutCorner
                      onMouseEnter={() => {
                        setHoveredStep(index);
                      }}
                      onMouseLeave={() => {
                        setHoveredStep(null);
                      }}
                      className="flex-1 hover:-translate-y-0.5 hover:shadow-raised"
                    >
                      <CardHeader className="gap-3 pb-2">
                        <div className="flex items-center justify-between gap-2">
                          <DuotoneIconBadge size="sm">
                            <StepIcon size={18} hovered={isHovered} />
                          </DuotoneIconBadge>
                          <ProcessStepLottie stepIndex={index} />
                        </div>
                        <CardTitle>{step.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-small text-fg-muted leading-relaxed">
                          {step.description}
                        </p>
                      </CardContent>
                    </SpotlightCard>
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
