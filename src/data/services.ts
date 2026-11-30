export type ServiceSlug =
  | 'web-development'
  | 'mobile-apps'
  | 'ui-ux-design'
  | 'branding';

export type ServiceIconKey = 'globe' | 'smartphone' | 'layers' | 'sparkles';

export interface ServiceItem {
  slug: ServiceSlug;
  number: string;
  icon: ServiceIconKey;
  timelineWeeks: string;
  relatedProjects: readonly string[];
}

export const SERVICES_DATA: readonly ServiceItem[] = [
  {
    slug: 'web-development',
    number: '01',
    icon: 'globe',
    timelineWeeks: '3–6',
    relatedProjects: ['maibi', 'nawat'],
  },
  {
    slug: 'mobile-apps',
    number: '02',
    icon: 'smartphone',
    timelineWeeks: '6–10',
    relatedProjects: ['foda', 'maibi'],
  },
  {
    slug: 'ui-ux-design',
    number: '03',
    icon: 'layers',
    timelineWeeks: '2–4',
    relatedProjects: ['nawat', 'foda'],
  },
  {
    slug: 'branding',
    number: '04',
    icon: 'sparkles',
    timelineWeeks: '2–3',
    relatedProjects: ['tayba', 'nawat'],
  },
] as const;

export function getServiceBySlug(slug: string | undefined): ServiceItem | undefined {
  return SERVICES_DATA.find((service) => service.slug === slug);
}
