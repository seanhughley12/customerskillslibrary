// Every static file URL goes through asset() so the app works at a domain root, under a
// repository subpath (GitHub Pages) and from a folder via file:// (portable build, base './').
export const BASE = import.meta.env.BASE_URL;
export const isHashRouter = import.meta.env.VITE_ROUTER === 'hash';

export function asset(path: string): string {
  return BASE + path.replace(/^\//, '');
}

/** Absolute, shareable link to a route in this app. With a site URL (content/site.json or VITE_SITE_URL)
 * links always point at the live site, which uses path routes, even from the portable preview. */
export function shareUrl(route: string): string {
  const r = route.replace(/^\//, '');
  const configured = import.meta.env.VITE_SITE_URL as string | undefined;
  if (configured) {
    return configured.replace(/\/?$/, '/') + r;
  }
  if (typeof window === 'undefined') return '/' + r;
  if (isHashRouter) return `${window.location.href.split('#')[0]}#/${r}`;
  return new URL(BASE + r, window.location.origin).href;
}
