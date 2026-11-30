import { useTranslation } from 'react-i18next';
import { AuroraBeamsBackground } from '@/components/backgrounds/AuroraBeamsBackground';
import { DottedGlowBackground } from '@/components/backgrounds/DottedGlowBackground';
import { InteractiveGridBackground } from '@/components/backgrounds/InteractiveGridBackground';
import {
  AnimatedCompassIcon,
  AnimatedGlobeIcon,
  AnimatedLayersIcon,
  AnimatedRocketIcon,
  AnimatedShieldCheckIcon,
} from '@/components/icons/AnimatedIcons';
import { DuotoneIconBadge } from '@/components/icons/DuotoneIconBadge';
import { WhyCraftxIllustration } from '@/components/illustrations/SectionIllustrations';
import { AnimatedNumber } from '@/components/motion/AnimatedNumber';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { Badge } from '@/components/ui/badge';

interface StatItem {
  value: string;
  label: string;
}

interface ValueItem {
  title: string;
  description: string;
}

const STAT_ICONS = [
  AnimatedRocketIcon,
  AnimatedLayersIcon,
  AnimatedGlobeIcon,
] as const;

const VALUE_ICONS = [
  AnimatedCompassIcon,
  AnimatedShieldCheckIcon,
  AnimatedGlobeIcon,
] as const;

function parseStatValue(raw: string): { prefix: string; num: number; suffix: string } {
  const match = raw.match(/^(\D*)(\d+)(.*)$/);
  if (!match) {
    return { prefix: '', num: 0, suffix: raw };
  }
  return {
    prefix: match[1] ?? '',
    num: Number(match[2] ?? 0),
    suffix: match[3] ?? '',
  };
}

/**
 * Redesigned Why CraftX section featuring an IconScout-inspired Innovation & UI Craft illustration,
 * animated studio stat tickers with duotone icons, a full-width Mission spotlight banner,
 * and a 3-column Core Values grid (without individual team mentions).
 */
export function AboutPreviewSection() {
  const { t } = useTranslation();
  const stats = t('about.stats', { returnObjects: true }) as StatItem[];
  const values = t('about.values', { returnObjects: true }) as ValueItem[];

  return (
    <section
      id="about"
      aria-labelledby="about-preview-heading"
      className="scroll-mt-20 relative overflow-hidden border-y border-border bg-bg-subtle/75 py-12 sm:py-16 lg:py-24"
    >
      <InteractiveGridBackground variant="dots" interactive={false} />

      <div className="cx-container relative z-10 flex flex-col gap-10">
        {/* Top Row: Story + Animated Metrics vs. Innovation Illustration */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <MotionReveal className="flex flex-col items-start gap-6 lg:col-span-6">
            <Badge variant="accent">{t('about.eyebrow')}</Badge>
            <h2 id="about-preview-heading" className="font-heading text-h1 text-fg">
              {t('about.title')}
            </h2>
            <p className="text-body text-fg-muted leading-relaxed">{t('about.story')}</p>

            <div className="grid w-full grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
              {stats.map((stat, idx) => {
                const parsed = parseStatValue(stat.value);
                const StatIcon = STAT_ICONS[idx] ?? AnimatedRocketIcon;
                return (
                  <SpotlightCard key={stat.label} cutCorner className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-heading text-h2 text-accent-text" dir="ltr">
                        <AnimatedNumber
                          prefix={parsed.prefix}
                          value={parsed.num}
                          suffix={parsed.suffix}
                        />
                      </p>
                      <StatIcon size={18} className="text-brand-xblue/80" />
                    </div>
                    <p className="mt-1 text-caption text-fg-muted">{stat.label}</p>
                  </SpotlightCard>
                );
              })}
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-6">
            <WhyCraftxIllustration />
          </MotionReveal>
        </div>

        {/* Middle Highlight: Studio Mission Banner */}
        <MotionReveal delay={0.06}>
          <SpotlightCard darkSurface cutCorner borderBeam raised>
            <AuroraBeamsBackground darkSurface intensity="subtle" />
            <DottedGlowBackground />
            <div className="relative z-10 p-6 sm:p-8 lg:p-10">
              <div className="max-w-4xl">
                <span className="text-caption font-semibold text-xblue">
                  {t('about.missionTitle')}
                </span>
                <p className="mt-2 font-heading text-h3 text-white leading-snug sm:text-h2">
                  {t('about.missionText')}
                </p>
              </div>
            </div>
          </SpotlightCard>
        </MotionReveal>

        {/* Bottom 3-Column Core Values Bento Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {values.map((val, idx) => {
            const Icon = VALUE_ICONS[idx] ?? AnimatedCompassIcon;
            return (
              <MotionReveal key={val.title} delay={idx * 0.06} className="h-full">
                <SpotlightCard cutCorner className="h-full p-6 hover:-translate-y-0.5 hover:shadow-raised">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <DuotoneIconBadge size="md">
                        <Icon size={20} />
                      </DuotoneIconBadge>
                      <span className="font-mono text-caption font-bold text-fg-subtle">
                        0{String(idx + 1)}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-heading text-h3 text-fg">{val.title}</h3>
                      <p className="mt-2 text-small text-fg-muted leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
