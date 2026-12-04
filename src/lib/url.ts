/**
 * lib/url.ts
 * ----------
 * Prefixes site-internal paths with the Vite base URL so links work
 * everywhere: in dev mode (base "/") and in production on the custom
 * domain https://rebophot.de/ (also base "/"). If the site is ever
 * hosted from a sub-path again, this is what keeps runtime hrefs valid.
 *
 * Vite rewrites asset references itself, but not runtime hrefs injected
 * by JavaScript — those have to go through `withBase` by hand.
 */

/** Vite's configured base — "/" in dev and in production (custom domain root). */
const base = import.meta.env.BASE_URL

/**
 * `withBase('/termine/')` → '/termine/' both on the custom domain and
 * in dev mode. Paths that are not root-absolute
 * (external URLs, `#anchors`, `tel:`/`mailto:`) pass through untouched.
 */
export function withBase(path: string): string {
  if (!path.startsWith('/')) return path
  return `${base.replace(/\/$/, '')}${path}`
}
