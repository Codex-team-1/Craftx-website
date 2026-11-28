import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SmartImage } from '@/components/ui/smart-image';
import { TEAM_MEMBERS } from '@/data/team';

interface StatItem {
  value: string;
  label: string;
}

export function AboutPreviewSection() {
  const { t } = useTranslation();
  const stats = t('about.stats', { returnObjects: true }) as StatItem[];

  return (
    <section
      aria-labelledby="about-preview-heading"
      className="border-y border-border bg-bg-subtle py-16 lg:py-24"
    >
      <div className="cx-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Story & Key Numbers */}
          <MotionReveal className="flex flex-col gap-6 lg:col-span-6">
            <span className="text-caption font-semibold text-accent-text">
              {t('about.eyebrow')}
            </span>
            <h2 id="about-preview-heading" className="font-heading text-h1 text-fg">
              {t('about.title')}
            </h2>
            <p className="text-body text-fg-muted leading-relaxed">{t('about.story')}</p>

            <div className="grid grid-cols-3 gap-4 pt-2">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-control border border-border bg-surface p-4"
                >
                  <p className="font-heading text-h2 text-accent-text" dir="ltr">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-caption text-fg-muted">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Button asChild variant="outline">
                <Link to="/about">
                  <span>{t('common.learnMore')}</span>
                  <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </MotionReveal>

          {/* Team Cards */}
          <div className="flex flex-col gap-4 lg:col-span-6">
            {TEAM_MEMBERS.map((member, index) => {
              const name = t(`about.members.${member.id}.name`);
              const role = t(`about.members.${member.id}.role`);
              const bio = t(`about.members.${member.id}.bio`);

              return (
                <MotionReveal key={member.id} delay={index * 0.06}>
                  <Card cutCorner className="flex items-center gap-5 p-5">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-border bg-bg-subtle">
                      <SmartImage
                        src={member.photo}
                        alt={name}
                        width={64}
                        height={64}
                        fallbackLabel={member.initials}
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-heading text-body font-bold text-fg">{name}</h3>
                      <p className="text-caption font-semibold text-accent-text">{role}</p>
                      <p className="text-small text-fg-muted">{bio}</p>
                    </div>
                  </Card>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
