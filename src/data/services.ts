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
  startingPriceDzd: string;
  timelineWeeks: string;
  relatedProjects: readonly string[];
}

export const SERVICES_DATA: readonly ServiceItem[] = [
  {
    slug: 'web-development',
    number: '01',
    icon: 'globe',
    startingPriceDzd: '120,000',
    timelineWeeks: '3–6',
    relatedProjects: ['maibi', 'nawat'],
  },
  {
    slug: 'mobile-apps',
    number: '02',
    icon: 'smartphone',
    startingPriceDzd: '280,000',
    timelineWeeks: '6–10',
    relatedProjects: ['foda', 'maibi'],
  },
  {
    slug: 'ui-ux-design',
    number: '03',
    icon: 'layers',
    startingPriceDzd: '85,000',
    timelineWeeks: '2–4',
    relatedProjects: ['nawat', 'foda'],
  },
  {
    slug: 'branding',
    number: '04',
    icon: 'sparkles',
    startingPriceDzd: '65,000',
    timelineWeeks: '2–3',
    relatedProjects: ['tayba', 'nawat'],
  },
] as const;

export function getServiceBySlug(slug: string | undefined): ServiceItem | undefined {
  return SERVICES_DATA.find((service) => service.slug === slug);
}
