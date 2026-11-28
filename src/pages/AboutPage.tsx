import { useTranslation } from 'react-i18next';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { CTABanner } from '@/components/sections/CTABanner';
import { Seo } from '@/components/seo/Seo';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SmartImage } from '@/components/ui/smart-image';
import { TEAM_MEMBERS } from '@/data/team';

interface ValueItem {
  title: string;
  description: string;
}

interface StatItem {
  value: string;
  label: string;
}

export function AboutPage() {
  const { t } = useTranslation();
  const values = t('about.values', { returnObjects: true }) as ValueItem[];
  const stats = t('about.stats', { returnObjects: true }) as StatItem[];

  return (
    <>
      <Seo
        title={`${t('nav.about')} | CraftX Team`}
        description={t('about.story')}
        path="/about"
      />

      <section className="border-b border-border bg-bg-subtle py-16 lg:py-20">
        <div className="cx-container">
          <MotionReveal className="max-w-3xl flex flex-col gap-5">
            <span className="text-caption font-semibold text-accent-text">
              {t('about.eyebrow')}
            </span>
            <h1 className="font-heading text-h1 text-fg sm:text-display">{t('about.title')}</h1>
            <p className="text-body text-fg-muted sm:text-lg leading-relaxed">{t('about.story')}</p>
          </MotionReveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <Card key={stat.label} className="p-6">
                <p className="font-heading text-h1 text-accent-text" dir="ltr">
                  {stat.value}
                </p>
                <p className="mt-1 text-small text-fg-muted">{stat.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 lg:py-20">
        <div className="cx-container flex flex-col gap-12">
          <MotionReveal>
            <Card cutCorner className="bg-ink-950 p-8 text-white border-ink-800 sm:p-10">
              <span className="text-caption font-semibold text-xblue">
                {t('about.missionTitle')}
              </span>
              <p className="mt-3 max-w-3xl font-heading text-h2 text-white leading-snug">
                {t('about.missionText')}
              </p>
            </Card>
          </MotionReveal>

          <div>
            <h2 className="mb-6 font-heading text-h2 text-fg">{t('about.valuesTitle')}</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {values.map((val, idx) => (
                <MotionReveal key={val.title} delay={idx * 0.05} className="h-full">
                  <Card cutCorner className="h-full">
                    <CardHeader>
                      <CardTitle>{val.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-small text-fg-muted leading-relaxed">
                        {val.description}
                      </p>
                    </CardContent>
                  </Card>
                </MotionReveal>
              ))}
            </div>
          </div>

          {/* Team */}
          <div>
            <div className="mb-8 flex flex-col gap-2">
              <h2 className="font-heading text-h2 text-fg">{t('about.teamTitle')}</h2>
              <p className="text-body text-fg-muted">{t('about.teamSubtitle')}</p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {TEAM_MEMBERS.map((member, idx) => {
                const name = t(`about.members.${member.id}.name`);
                const role = t(`about.members.${member.id}.role`);
                const bio = t(`about.members.${member.id}.bio`);

                return (
                  <MotionReveal key={member.id} delay={idx * 0.05} className="h-full">
                    <Card cutCorner className="flex h-full flex-col gap-4 p-6">
                      <div className="h-20 w-20 overflow-hidden rounded-full border border-border bg-bg-subtle">
                        <SmartImage
                          src={member.photo}
                          alt={name}
                          width={80}
                          height={80}
                          fallbackLabel={member.initials}
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <h3 className="font-heading text-h3 text-fg">{name}</h3>
                        <p className="text-small font-semibold text-accent-text">{role}</p>
                        <p className="mt-2 text-small text-fg-muted leading-relaxed">{bio}</p>
                      </div>
                    </Card>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
