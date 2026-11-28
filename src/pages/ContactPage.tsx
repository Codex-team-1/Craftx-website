import { useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { z } from 'zod';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { Seo } from '@/components/seo/Seo';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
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

const PACKAGE_TO_BUDGET: Record<string, string> = {
  starter: 'starter',
  business: 'business',
  custom: 'custom',
};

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
  const initialBudget =
    PACKAGE_TO_BUDGET[searchParams.get('package') ?? ''] ?? '';
  const initialMessage = searchParams.get('estimate') ?? '';

  const contactSchema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(2, t('contact.validation.nameRequired')),
        contact: z.string().trim().min(5, t('contact.validation.contactRequired')),
        service: z.string().min(1, t('contact.validation.serviceRequired')),
        budget: z.string().min(1, t('contact.validation.budgetRequired')),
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
      budget: initialBudget,
      message: initialMessage,
      companyWebsite: '',
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitStatus('idle');
    trackEvent('contact_submit_attempt', {
      service: values.service,
      budget: values.budget,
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

      <section className="border-b border-border bg-bg-subtle py-16 lg:py-20">
        <div className="cx-container">
          <MotionReveal className="max-w-2xl flex flex-col gap-4">
            <span className="text-caption font-semibold text-accent-text">
              {t('contact.eyebrow')}
            </span>
            <h1 className="font-heading text-h1 text-fg sm:text-display">{t('contact.title')}</h1>
            <p className="text-body text-fg-muted sm:text-lg">{t('contact.subtitle')}</p>
          </MotionReveal>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="cx-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Form */}
          <MotionReveal className="lg:col-span-7">
            <Card cutCorner className="p-6 sm:p-8">
              <h2 className="mb-6 font-heading text-h2 text-fg">{t('contact.formTitle')}</h2>

              {submitStatus === 'success' ? (
                <div
                  role="status"
                  className="flex flex-col items-start gap-4 rounded-card border border-success/30 bg-success-soft p-6"
                >
                  <CheckCircle2 className="h-8 w-8 text-success" aria-hidden="true" />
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
                        placeholder={t('contact.fields.contact.placeholder')}
                        error={Boolean(errors.contact)}
                        {...register('contact')}
                      />
                    </FormField>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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
                      id="contact-budget"
                      label={t('contact.fields.budget.label')}
                      error={errors.budget?.message}
                      required
                    >
                      <Controller
                        name="budget"
                        control={control}
                        render={({ field }) => (
                          <Select value={field.value} onValueChange={field.onChange}>
                            <SelectTrigger
                              id="contact-budget"
                              error={Boolean(errors.budget)}
                            >
                              <SelectValue placeholder={t('contact.fields.budget.placeholder')} />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="starter">
                                {t('contact.fields.budget.options.starter')}
                              </SelectItem>
                              <SelectItem value="business">
                                {t('contact.fields.budget.options.business')}
                              </SelectItem>
                              <SelectItem value="custom">
                                {t('contact.fields.budget.options.custom')}
                              </SelectItem>
                              <SelectItem value="unsure">
                                {t('contact.fields.budget.options.unsure')}
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        )}
                      />
                    </FormField>
                  </div>

                  <FormField
                    id="contact-message"
                    label={t('contact.fields.message.label')}
                    error={errors.message?.message}
                    required
                  >
                    <Textarea
                      id="contact-message"
                      placeholder={t('contact.fields.message.placeholder')}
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

                  <Button type="submit" size="lg" isLoading={isSubmitting} className="w-full sm:w-fit">
                    {!isSubmitting && <Send className="h-4 w-4 rtl-flip" aria-hidden="true" />}
                    <span>{isSubmitting ? t('contact.submitting') : t('contact.submit')}</span>
                  </Button>
                </form>
              )}
            </Card>
          </MotionReveal>

          {/* Direct Channels & Socials */}
          <MotionReveal delay={0.08} className="flex flex-col gap-6 lg:col-span-5">
            <Card className="p-6 sm:p-8 flex flex-col gap-6">
              <div>
                <h2 className="font-heading text-h2 text-fg">{t('contact.directTitle')}</h2>
                <p className="mt-1 text-small text-fg-muted">{t('contact.directSubtitle')}</p>
              </div>

              <div className="flex flex-col gap-3">
                <Button asChild variant="primary" size="lg" className="justify-start">
                  <a
                    href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackEvent('whatsapp_click', { location: 'contact_page' });
                    }}
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    <span>{t('contact.whatsappButton')}</span>
                  </a>
                </Button>

                <Button asChild variant="outline" size="lg" className="justify-start">
                  <a href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`}>
                    <Phone className="h-5 w-5 text-accent-text" aria-hidden="true" />
                    <span>{t('contact.phoneButton')} · </span>
                    <span dir="ltr">{SITE_CONFIG.phone}</span>
                  </a>
                </Button>

                <Button asChild variant="outline" size="lg" className="justify-start">
                  <a href={`mailto:${SITE_CONFIG.email}`}>
                    <Mail className="h-5 w-5 text-accent-text" aria-hidden="true" />
                    <span>{t('contact.emailButton')} · </span>
                    <span dir="ltr">{SITE_CONFIG.email}</span>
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
                      Instagram
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <a
                      href={SITE_CONFIG.socials.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Facebook
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <a
                      href={SITE_CONFIG.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
