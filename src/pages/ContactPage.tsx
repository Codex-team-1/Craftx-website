import { useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowUpRight, CheckCircle2, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { z } from 'zod';
import { PageHeroShell } from '@/components/backgrounds/PageHeroShell';
import { DuotoneIconBadge } from '@/components/icons/DuotoneIconBadge';
import { SendMessageLottie } from '@/components/lottie/LottieScenes';
import { KineticText } from '@/components/motion/KineticText';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { Seo } from '@/components/seo/Seo';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { SITE_CONFIG } from '@/config/site';
import { trackEvent } from '@/lib/analytics';
import { submitContact } from '@/lib/contact';

const SERVICE_SLUG_TO_OPTION: Record<string, string> = {
  'web-development': 'web',
  'mobile-apps': 'mobile',
  'ui-ux-design': 'uiux',
  branding: 'branding',
  web: 'web',
  mobile: 'mobile',
  uiux: 'uiux',
  full: 'full',
};

export function ContactPage() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const initialService =
    SERVICE_SLUG_TO_OPTION[searchParams.get('service') ?? ''] ?? '';

  const contactSchema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(2, t('contact.validation.nameRequired')),
        contact: z.string().trim().min(5, t('contact.validation.contactRequired')),
        service: z.string().min(1, t('contact.validation.serviceRequired')),
        message: z.string().trim().min(10, t('contact.validation.messageRequired')),
        companyWebsite: z.string().optional(),
      }),
    [t],
  );

  type ContactFormValues = z.infer<typeof contactSchema>;

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      contact: '',
      service: initialService,
      message: '',
      companyWebsite: '',
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitStatus('idle');
    trackEvent('contact_submit_attempt', {
      service: values.service,
    });

    try {
      const response = await submitContact(values);
      if (response.ok) {
        setSubmitStatus('success');
        trackEvent('contact_submit_success', { service: values.service });
        toast.success(t('contact.successTitle'), {
          description: t('contact.successMessage'),
        });
        reset();
      } else {
        setSubmitStatus('error');
        toast.error(t('contact.errorTitle'), {
          description: t('contact.errorMessage'),
        });
      }
    } catch {
      setSubmitStatus('error');
      toast.error(t('contact.errorTitle'), {
        description: t('contact.errorMessage'),
      });
    }
  };

  return (
    <>
      <Seo
        title={`${t('nav.contact')} | CraftX Team`}
        description={t('contact.subtitle')}
        path="/contact"
      />

      <PageHeroShell>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <MotionReveal className="flex max-w-2xl flex-col items-start gap-4 lg:col-span-8">
            <Badge variant="accent">{t('contact.eyebrow')}</Badge>
            <h1 className="font-heading text-h1 text-fg sm:text-display">
              <KineticText text={t('contact.title')} />
            </h1>
            <p className="text-body text-fg-muted sm:text-lg">{t('contact.subtitle')}</p>
          </MotionReveal>

          <MotionReveal delay={0.08} className="hidden lg:col-span-4 lg:flex lg:justify-end">
            <SendMessageLottie className="h-36 w-52" />
          </MotionReveal>
        </div>
      </PageHeroShell>

      <section className="py-12 sm:py-16 lg:py-24">
        <div className="cx-container grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12">
          {/* Contact Form */}
          <MotionReveal className="lg:col-span-7">
            <SpotlightCard cutCorner borderBeam className="p-6 sm:p-8">
              <h2 className="mb-6 font-heading text-h2 text-fg">{t('contact.formTitle')}</h2>

              {submitStatus === 'success' ? (
                <div
                  role="status"
                  className="flex flex-col items-start gap-4 rounded-card border border-success/30 bg-success-soft p-6"
                >
                  <div className="flex w-full items-center justify-between gap-4">
                    <CheckCircle2 className="h-8 w-8 text-success" aria-hidden="true" />
                    <SendMessageLottie className="h-16 w-24" />
                  </div>
                  <div>
                    <h3 className="font-heading text-h3 text-fg">{t('contact.successTitle')}</h3>
                    <p className="mt-1 text-small text-fg-muted">{t('contact.successMessage')}</p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setSubmitStatus('idle');
                    }}
                  >
                    {t('contact.sendAnother')}
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={(event) => {
                    void handleSubmit(onSubmit)(event);
                  }}
                  noValidate
                  className="flex flex-col gap-5"
                >
                  {/* Honeypot field hidden from human users */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="companyWebsite">Company website</label>
                    <input
                      id="companyWebsite"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      {...register('companyWebsite')}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <FormField
                      id="contact-name"
                      label={t('contact.fields.name.label')}
                      error={errors.name?.message}
                      required
                    >
                      <Input
                        id="contact-name"
                        placeholder={t('contact.fields.name.placeholder')}
                        autoComplete="name"
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className="scroll-mt-24 scroll-mb-24"
                        error={Boolean(errors.name)}
                        {...register('name')}
                      />
                    </FormField>

                    <FormField
                      id="contact-info"
                      label={t('contact.fields.contact.label')}
                      helperText={t('contact.fields.contact.helper')}
                      error={errors.contact?.message}
                      required
                    >
                      <Input
                        id="contact-info"
                        inputMode="email"
                        placeholder={t('contact.fields.contact.placeholder')}
                        autoComplete="email"
                        aria-describedby={errors.contact ? 'contact-info-error' : 'contact-info-helper'}
                        className="scroll-mt-24 scroll-mb-24"
                        error={Boolean(errors.contact)}
                        {...register('contact')}
                      />
                    </FormField>
                  </div>

                  <FormField
                    id="contact-service"
                    label={t('contact.fields.service.label')}
                    error={errors.service?.message}
                    required
                  >
                    <Controller
                      name="service"
                      control={control}
                      render={({ field }) => (
                        <Select value={field.value} onValueChange={field.onChange}>
                          <SelectTrigger
                            id="contact-service"
                            error={Boolean(errors.service)}
                          >
                            <SelectValue placeholder={t('contact.fields.service.placeholder')} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="web">
                              {t('contact.fields.service.options.web')}
                            </SelectItem>
                            <SelectItem value="mobile">
                              {t('contact.fields.service.options.mobile')}
                            </SelectItem>
                            <SelectItem value="uiux">
                              {t('contact.fields.service.options.uiux')}
                            </SelectItem>
                            <SelectItem value="branding">
                              {t('contact.fields.service.options.branding')}
                            </SelectItem>
                            <SelectItem value="full">
                              {t('contact.fields.service.options.full')}
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </FormField>

                  <FormField
                    id="contact-message"
                    label={t('contact.fields.message.label')}
                    error={errors.message?.message}
                    required
                  >
                    <Textarea
                      id="contact-message"
                      placeholder={t('contact.fields.message.placeholder')}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="scroll-mt-24 scroll-mb-24"
                      error={Boolean(errors.message)}
                      {...register('message')}
                    />
                  </FormField>

                  {submitStatus === 'error' && (
                    <p
                      role="alert"
                      className="rounded-control border border-danger/30 bg-danger-soft px-4 py-3 text-small text-danger"
                    >
                      {t('contact.errorMessage')}
                    </p>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    isLoading={isSubmitting}
                    className="w-full scroll-mt-24 scroll-mb-24 sm:w-fit"
                  >
                    {!isSubmitting && <Send className="h-4 w-4 rtl-flip" aria-hidden="true" />}
                    <span>{isSubmitting ? t('contact.submitting') : t('contact.submit')}</span>
                  </Button>
                </form>
              )}
            </SpotlightCard>
          </MotionReveal>

          {/* Direct Channels & Socials */}
          <MotionReveal delay={0.08} className="flex flex-col gap-6 lg:col-span-5">
            <SpotlightCard cutCorner className="p-6 sm:p-8">
              <div className="flex flex-col gap-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-heading text-h2 text-fg">{t('contact.directTitle')}</h2>
                    <p className="mt-1 text-small text-fg-muted">{t('contact.directSubtitle')}</p>
                  </div>
                  <DuotoneIconBadge size="md">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </DuotoneIconBadge>
                </div>

                <div className="flex flex-col gap-3">
                  <Button
                    asChild
                    variant="primary"
                    size="lg"
                    className="h-auto min-h-[48px] w-full justify-start whitespace-normal py-3 text-start"
                  >
                    <a
                      href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        trackEvent('whatsapp_click', { location: 'contact_page' });
                      }}
                    >
                      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>{t('contact.whatsappButton')}</span>
                    </a>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="h-auto min-h-[48px] w-full justify-start whitespace-normal py-3 text-start"
                  >
                    <a href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`} className="flex-wrap">
                      <Phone className="h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" />
                      <span>{t('contact.phoneButton')} ·</span>
                      <span dir="ltr">{SITE_CONFIG.phone}</span>
                    </a>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="h-auto min-h-[48px] w-full justify-start whitespace-normal py-3 text-start"
                  >
                    <a href={`mailto:${SITE_CONFIG.email}`} className="flex-wrap">
                      <Mail className="h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" />
                      <span>{t('contact.emailButton')} ·</span>
                      <span className="break-all" dir="ltr">
                        {SITE_CONFIG.email}
                      </span>
                    </a>
                  </Button>
                </div>

                <div className="border-t border-border pt-6">
                  <p className="mb-3 text-caption font-semibold text-fg-muted">
                    {t('contact.socialsTitle')}
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <Button asChild variant="outline" size="sm">
                      <a
                        href={SITE_CONFIG.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>Instagram</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </Button>
                    <Button asChild variant="outline" size="sm">
                      <a
                        href={SITE_CONFIG.socials.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>Facebook</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </Button>
                    <Button asChild variant="outline" size="sm">
                      <a
                        href={SITE_CONFIG.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>LinkedIn</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
