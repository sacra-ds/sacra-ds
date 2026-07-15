/**
 * Prefix an internal path with the site's configured base path.
 * GitHub Pages project sites are served from a subpath (e.g. "/repo/"),
 * and Astro does NOT auto-rewrite href/src strings — so every internal
 * link must go through this helper. External URLs must NOT use it.
 */
const BASE = import.meta.env.BASE_URL;

export function withBase(path: string): string {
  const base = BASE.endsWith('/') ? BASE.slice(0, -1) : BASE;
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${base}${p}`;
}
