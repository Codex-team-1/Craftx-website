import { useState } from 'react';
import { ArrowRight, CheckCircle2, Info, Sparkles } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { CraftXLogo } from '@/components/brand/CraftXLogo';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const COLOR_SWATCHES = [
  { name: 'Ink 950', hex: '#0F1729', bgClass: 'bg-ink-950' },
  { name: 'Ink 800', hex: '#1B2640', bgClass: 'bg-ink-800' },
  { name: 'Ink 600', hex: '#475069', bgClass: 'bg-ink-600' },
  { name: 'Ink 400', hex: '#8A93A8', bgClass: 'bg-ink-400' },
  { name: 'Ink 200', hex: '#D5D9E3', bgClass: 'bg-ink-200' },
  { name: 'Ink 100', hex: '#ECEEF4', bgClass: 'bg-ink-100' },
  { name: 'Ink 50', hex: '#F6F7FA', bgClass: 'bg-ink-50' },
  { name: 'White', hex: '#FFFFFF', bgClass: 'bg-white border border-ink-200' },
  { name: 'X Blue 400', hex: '#3F6BFA', bgClass: 'bg-brand-xblue' },
  { name: 'Blue 600', hex: '#2A4FD6', bgClass: 'bg-brand-600' },
  { name: 'Blue 800', hex: '#1E3A9E', bgClass: 'bg-brand-800' },
  { name: 'Blue 100', hex: '#DCE4FF', bgClass: 'bg-brand-100' },
  { name: 'Blue 50', hex: '#EEF2FF', bgClass: 'bg-brand-50' },
  { name: 'Success', hex: '#12805C', bgClass: 'bg-[#12805C]' },
  { name: 'Warning', hex: '#B45309', bgClass: 'bg-[#B45309]' },
  { name: 'Danger', hex: '#C62828', bgClass: 'bg-[#C62828]' },
] as const;

export function StyleguidePage() {
  const { t, i18n } = useTranslation();
  const [checked, setChecked] = useState(true);
  const [switched, setSwitched] = useState(true);
  const [selectedService, setSelectedService] = useState('web');

  return (
    <>
      <Helmet>
        <title>{t('styleguide.title')} | CraftX Team</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="cx-container py-12 lg:py-16">
        {/* Header & quick LTR/RTL + Light/Dark switcher */}
        <header className="mb-12 flex flex-col gap-6 border-b border-border pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-3">
            <Badge variant="accent" className="w-fit">
              {t('styleguide.badge')}
            </Badge>
            <h1 className="font-heading text-h1 text-fg">{t('styleguide.title')}</h1>
            <p className="max-w-2xl text-body text-fg-muted">{t('styleguide.subtitle')}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 rounded-card border border-border bg-bg-subtle p-4">
            <div className="flex items-center gap-2.5">
              <span className="text-caption font-semibold text-fg-muted">
                {t('styleguide.controls.direction')}:
              </span>
              <LanguageSwitcher />
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-caption font-semibold text-fg-muted">
                {t('styleguide.controls.theme')}:
              </span>
              <ThemeToggle />
            </div>
          </div>
        </header>

        <div className="flex flex-col gap-16">
          {/* 1. Brand Logo & Color Tokens */}
          <section aria-labelledby="sg-colors" className="flex flex-col gap-6">
            <h2 id="sg-colors" className="font-heading text-h2 text-fg">
              {t('styleguide.sections.colors')}
            </h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Card className="flex items-center justify-between p-6 bg-white text-ink-950">
                <CraftXLogo variant="primary" />
                <span className="text-caption text-ink-600">Primary · on White / Ink 50</span>
              </Card>
              <Card className="flex items-center justify-between p-6 bg-ink-950 text-white border-ink-800">
                <CraftXLogo variant="reverse" />
                <span className="text-caption text-ink-200">Reverse · on Ink 950</span>
              </Card>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
              {COLOR_SWATCHES.map((swatch) => (
                <div key={swatch.name} className="flex flex-col gap-2">
                  <div className={`h-16 w-full rounded-control ${swatch.bgClass}`} />
                  <div>
                    <p className="text-caption font-semibold text-fg">{swatch.name}</p>
                    <p className="text-caption text-fg-muted font-mono">{swatch.hex}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 2. Typography Scale */}
          <section aria-labelledby="sg-typography" className="flex flex-col gap-6">
            <h2 id="sg-typography" className="font-heading text-h2 text-fg">
              {t('styleguide.sections.typography')} ({i18n.language.toUpperCase()})
            </h2>
            <Card className="p-6 flex flex-col gap-5">
              <div>
                <span className="text-caption text-fg-muted">Display · 56/60</span>
                <p className="font-heading text-display text-fg">Build products people trust.</p>
              </div>
              <div>
                <span className="text-caption text-fg-muted">H1 · 40/44</span>
                <p className="font-heading text-h1 text-fg">
                  Des produits dignes de confiance.
                </p>
              </div>
              <div>
                <span className="text-caption text-fg-muted">H2 · 28/34</span>
                <p className="font-heading text-h2 text-fg" dir="rtl" lang="ar">
                  نبني منتجات يثق بها الناس.
                </p>
              </div>
              <div>
                <span className="text-caption text-fg-muted">H3 · 20/28</span>
                <p className="font-heading text-h3 text-fg">Four services, one team.</p>
              </div>
              <div>
                <span className="text-caption text-fg-muted">Body · 16/26 (AR 16/30)</span>
                <p className="text-body text-fg-muted">
                  CraftX Team designs and builds websites, mobile apps, and brands for Algerian
                  businesses ready to grow.
                </p>
              </div>
              <div className="flex flex-wrap gap-6">
                <span className="text-small text-fg-muted">Small · 14/22</span>
                <span className="text-caption text-fg-subtle">Caption · 12/18 · Min 12px</span>
              </div>
            </Card>
          </section>

          {/* 3. Buttons & States */}
          <section aria-labelledby="sg-buttons" className="flex flex-col gap-6">
            <h2 id="sg-buttons" className="font-heading text-h2 text-fg">
              {t('styleguide.sections.buttons')}
            </h2>
            <Card className="p-6 flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary">
                  {t('common.startProject')}
                  <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                </Button>
                <Button variant="dark">{t('common.viewWork')}</Button>
                <Button variant="outline">Download proposal</Button>
                <Button variant="ghost">{t('common.learnMore')}</Button>
                <Button variant="link">Text link</Button>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" isLoading>
                  {t('common.loading')}
                </Button>
                <Button variant="outline" isLoading>
                  {t('common.loading')}
                </Button>
                <Button variant="primary" disabled>
                  Disabled
                </Button>
                <Button variant="outline" disabled>
                  Disabled outline
                </Button>
                <Button
                  variant="outline"
                  onClick={() =>
                    toast.success('CraftX Toast', {
                      description: 'Styled with CraftX surface, radius, and ink tokens.',
                    })
                  }
                >
                  Trigger Sonner Toast
                </Button>
              </div>
            </Card>
          </section>

          {/* 4. Form Controls & Validation */}
          <section aria-labelledby="sg-inputs" className="flex flex-col gap-6">
            <h2 id="sg-inputs" className="font-heading text-h2 text-fg">
              {t('styleguide.sections.inputs')}
            </h2>
            <Card className="p-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <FormField
                id="sg-name"
                label="Full name / الاسم الكامل"
                helperText="We reply within one working day."
                required
              >
                <Input id="sg-name" placeholder="Amine Benali" />
              </FormField>

              <FormField
                id="sg-email-err"
                label="Email (Error state)"
                error="Enter a valid email address."
                required
              >
                <Input id="sg-email-err" defaultValue="amine@" error />
              </FormField>

              <FormField id="sg-disabled" label="Disabled input">
                <Input id="sg-disabled" disabled value="Algiers, Algeria" />
              </FormField>

              <FormField id="sg-select" label="Service needed">
                <Select value={selectedService} onValueChange={setSelectedService}>
                  <SelectTrigger id="sg-select">
                    <SelectValue placeholder="Choose a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="web">Web Development</SelectItem>
                    <SelectItem value="mobile">Mobile Apps</SelectItem>
                    <SelectItem value="uiux">UI/UX Design</SelectItem>
                    <SelectItem value="branding">Branding & Logos</SelectItem>
                  </SelectContent>
                </Select>
              </FormField>

              <div className="md:col-span-2">
                <FormField id="sg-notes" label="Project brief">
                  <Textarea
                    id="sg-notes"
                    placeholder="Tell us about your timeline, goals, and target users..."
                  />
                </FormField>
              </div>

              <div className="flex flex-wrap items-center gap-8 md:col-span-2">
                <div className="flex items-center gap-2.5">
                  <Checkbox
                    id="sg-check"
                    checked={checked}
                    onCheckedChange={(val) => {
                      setChecked(val === true);
                    }}
                  />
                  <Label htmlFor="sg-check">I accept the project terms</Label>
                </div>

                <div className="flex items-center gap-2.5">
                  <Checkbox id="sg-check-err" error />
                  <Label htmlFor="sg-check-err">Error checkbox</Label>
                </div>

                <div className="flex items-center gap-2.5">
                  <Switch
                    id="sg-switch"
                    checked={switched}
                    onCheckedChange={setSwitched}
                  />
                  <Label htmlFor="sg-switch">Arabic RTL support</Label>
                </div>
              </div>
            </Card>
          </section>

          {/* 5. Radix Interactive Primitives */}
          <section aria-labelledby="sg-radix" className="flex flex-col gap-6">
            <h2 id="sg-radix" className="font-heading text-h2 text-fg">
              {t('styleguide.sections.radix')}
            </h2>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Card className="p-6 flex flex-col gap-4">
                <h3 className="font-heading text-h3 text-fg">Tabs, Dialog, Dropdown & Tooltip</h3>
                <Tabs defaultValue="web">
                  <TabsList>
                    <TabsTrigger value="web">Web</TabsTrigger>
                    <TabsTrigger value="mobile">Mobile</TabsTrigger>
                    <TabsTrigger value="branding">Branding</TabsTrigger>
                  </TabsList>
                  <TabsContent value="web" className="text-small text-fg-muted">
                    Fast marketing websites, e-commerce, and scalable React web apps.
                  </TabsContent>
                  <TabsContent value="mobile" className="text-small text-fg-muted">
                    Smooth Android and iOS experiences tailored for Algerian users.
                  </TabsContent>
                  <TabsContent value="branding" className="text-small text-fg-muted">
                    Logos, guidelines, and trilingual visual systems.
                  </TabsContent>
                </Tabs>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline">Open Dialog</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Project Kickoff</DialogTitle>
                        <DialogDescription>
                          Cut-corner dialog styled with CraftX tokens and RTL mirroring.
                        </DialogDescription>
                      </DialogHeader>
                      <DialogFooter>
                        <Button variant="primary">Confirm</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline">Dropdown Menu</Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Web Development</DropdownMenuItem>
                      <DropdownMenuItem>Mobile Apps</DropdownMenuItem>
                      <DropdownMenuItem>UI/UX Design</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" aria-label="More information">
                        <Info className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Tooltip using Ink 950 / Ink 50 tokens</TooltipContent>
                  </Tooltip>
                </div>
              </Card>

              <Accordion type="single" collapsible className="flex flex-col gap-3">
                <AccordionItem value="item-1">
                  <AccordionTrigger>How long does a website take?</AccordionTrigger>
                  <AccordionContent>
                    Most marketing websites launch in 3 to 5 weeks from discovery to production.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Do you support Arabic, French, and English?</AccordionTrigger>
                  <AccordionContent>
                    Yes, every interface is engineered with native RTL mirroring and trilingual copy.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </section>

          {/* 6. Cut-Corner Cards & Badges */}
          <section aria-labelledby="sg-cards" className="flex flex-col gap-6">
            <h2 id="sg-cards" className="font-heading text-h2 text-fg">
              {t('styleguide.sections.cards')}
            </h2>

            <div className="flex flex-wrap gap-2">
              <Badge variant="default">UI/UX</Badge>
              <Badge variant="accent">Web Development</Badge>
              <Badge variant="success">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {t('common.deliveredBadge')}
              </Badge>
              <Badge variant="warning">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {t('common.conceptBadge')}
              </Badge>
              <Badge variant="danger">Action required</Badge>
              <Badge variant="outline">DZD</Badge>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Card cutCorner className="hover:shadow-raised">
                <CardHeader>
                  <span className="text-caption font-semibold uppercase tracking-wider text-accent-text">
                    PORTFOLIO · E-COMMERCE
                  </span>
                  <CardTitle>Maibi — Cut-corner feature card</CardTitle>
                  <CardDescription>
                    Notice the top inline-end corner is cut to 4px while the other three corners
                    stay 16px, mirroring automatically in Arabic RTL.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-28 rounded-control bg-bg-subtle border border-border flex items-center justify-center text-caption text-fg-muted">
                    Project cover preview
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="link">
                    {t('common.viewCaseStudy')}
                    <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                  </Button>
                </CardFooter>
              </Card>

              <Card cutCorner raised className="bg-ink-950 text-white border-ink-800">
                <CardHeader>
                  <span className="text-caption font-semibold uppercase tracking-wider text-xblue">
                    04 · LAUNCH
                  </span>
                  <CardTitle className="text-white">Inverse Dark Feature Card</CardTitle>
                  <CardDescription className="text-ink-200">
                    Used on high-emphasis process steps and dark proposal sections.
                  </CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button variant="primary">
                    {t('common.startProject')}
                    <ArrowRight className="h-4 w-4 rtl-flip" aria-hidden="true" />
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
