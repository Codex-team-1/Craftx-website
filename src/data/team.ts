export interface TeamMember {
  id: string;
  photo: string;
  initials: string;
}

export const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    id: 'founderEng',
    photo: '/assets/team/member-1.webp',
    initials: 'YB',
  },
  {
    id: 'designLead',
    photo: '/assets/team/member-2.webp',
    initials: 'SM',
  },
  {
    id: 'mobileEng',
    photo: '/assets/team/member-3.webp',
    initials: 'AK',
  },
] as const;

export interface PricingTier {
  id: 'starter' | 'business' | 'custom';
  highlighted?: boolean;
  priceDzd: string;
}

export const PRICING_TIERS: readonly PricingTier[] = [
  {
    id: 'starter',
    priceDzd: '85,000',
  },
  {
    id: 'business',
    highlighted: true,
    priceDzd: '180,000',
  },
  {
    id: 'custom',
    priceDzd: '320,000',
  },
] as const;
