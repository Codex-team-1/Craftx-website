export type ProjectCategory = 'web' | 'mobile' | 'branding';

export interface ProjectItem {
  slug: string;
  category: ProjectCategory;
  featured: boolean;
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
    featured: true,
    isConcept: false,
    year: '2025',
    // Set coverImage/galleryImages once WebP captures exist under public/assets/projects/
    coverImage: '',
    galleryImages: [],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    liveUrl: 'https://maibi.dz',
  },
  {
    slug: 'foda',
    category: 'mobile',
    featured: true,
    isConcept: false,
    year: '2025',
    coverImage: '',
    galleryImages: [],
    techStack: ['React Native', 'TypeScript', 'Expo', 'Firebase', 'REST API'],
  },
  {
    slug: 'nawat',
    category: 'web',
    featured: false,
    isConcept: true,
    year: '2025',
    coverImage: '',
    galleryImages: [],
    techStack: ['React', 'TypeScript', 'Figma', 'Tailwind CSS', 'i18next'],
  },
  {
    slug: 'tayba',
    category: 'branding',
    featured: false,
    isConcept: true,
    year: '2024',
    coverImage: '',
    galleryImages: [],
    techStack: ['Brand Strategy', 'Logo Design', 'Arabic Typography', 'Packaging', 'Figma'],
  },
] as const;

export const FEATURED_PROJECTS: readonly ProjectItem[] = PROJECTS_DATA.filter(
  (project) => project.featured,
);

export function getProjectBySlug(slug: string | undefined): ProjectItem | undefined {
  return PROJECTS_DATA.find((project) => project.slug === slug);
}
