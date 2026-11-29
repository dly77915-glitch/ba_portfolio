/**
 * URL helpers — always use these for internal links; never hardcode base.
 * Reads BASE_URL from Astro environment (set via astro.config.mjs).
 */

export const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Resolve an internal path relative to the deployment base. */
export function url(path: string): string {
  const base = BASE.endsWith('/') ? BASE.slice(0, -1) : BASE;
  const normalised = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalised}`;
}

/** Return the canonical URL for a given path. */
export function canonicalUrl(path: string, site: string): string {
  const base = site.endsWith('/') ? site.slice(0, -1) : site;
  return `${base}${url(path)}`;
}
