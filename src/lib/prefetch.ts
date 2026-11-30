/**
 * Memoized dynamic route & chunk loaders with idle and pointer-intent prefetching
 * so secondary routes open instantaneously without bloating the initial landing bundle.
 */

function createLoader<T>(factory: () => Promise<T>): () => Promise<T> {
  let cached: Promise<T> | null = null;
  return () => {
    cached ??= factory();
    return cached;
  };
}

export const loadProjectsPage = createLoader(() => import('@/pages/ProjectsPage'));
export const loadContactPage = createLoader(() => import('@/pages/ContactPage'));
export const loadStyleguidePage = createLoader(() => import('@/pages/StyleguidePage'));
export const loadNotFoundPage = createLoader(() => import('@/pages/NotFoundPage'));

export function prefetchRoute(to: string): void {
  if (to.startsWith('/projects')) {
    void loadProjectsPage();
  } else if (to.startsWith('/contact')) {
    void loadContactPage();
  } else if (to.startsWith('/styleguide')) {
    void loadStyleguidePage();
  }
}

export function prefetchSecondaryRoutes(): void {
  void loadProjectsPage();
  void loadContactPage();
}
