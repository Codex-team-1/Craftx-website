export type ProjectCategory = 'web' | 'mobile' | 'branding';

export interface ProjectItem {
  slug: string;
  category: ProjectCategory;
  isConcept: boolean;
  year: string;
  coverImage: string;
  galleryImages: readonly string[];
  techStack: readonly string[];
  liveUrl?: string;
}

export const PROJECTS_DATA: readonly ProjectItem[] = [
  {
    slug: 'maibi',
    category: 'web',
    isConcept: false,
    year: '2025',
    coverImage: '/assets/projects/maibi-cover.webp',
    galleryImages: [
      '/assets/projects/maibi-screen-1.webp',
      '/assets/projects/maibi-screen-2.webp',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    liveUrl: 'https://maibi.dz',
  },
  {
    slug: 'foda',
    category: 'mobile',
    isConcept: false,
    year: '2025',
    coverImage: '/assets/projects/foda-cover.webp',
    galleryImages: [
      '/assets/projects/foda-screen-1.webp',
      '/assets/projects/foda-screen-2.webp',
    ],
    techStack: ['React Native', 'TypeScript', 'Expo', 'Firebase', 'REST API'],
  },
  {
    slug: 'nawat',
    category: 'web',
    isConcept: true,
    year: '2025',
    coverImage: '/assets/projects/nawat-cover.webp',
    galleryImages: [
      '/assets/projects/nawat-screen-1.webp',
      '/assets/projects/nawat-screen-2.webp',
    ],
    techStack: ['React', 'TypeScript', 'Figma', 'Tailwind CSS', 'i18next'],
  },
  {
    slug: 'tayba',
    category: 'branding',
    isConcept: true,
    year: '2024',
    coverImage: '/assets/projects/tayba-cover.webp',
    galleryImages: [
      '/assets/projects/tayba-screen-1.webp',
      '/assets/projects/tayba-screen-2.webp',
    ],
    techStack: ['Brand Strategy', 'Logo Design', 'Arabic Typography', 'Packaging', 'Figma'],
  },
] as const;

export function getProjectBySlug(slug: string | undefined): ProjectItem | undefined {
  return PROJECTS_DATA.find((project) => project.slug === slug);
}
