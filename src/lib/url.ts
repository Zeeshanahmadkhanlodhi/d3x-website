/** Prefix an internal path with the configured base path. Keeps the build portable. */
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '/');

export function url(path = ''): string {
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  const [p, hash] = path.split('#');
  const clean = p.replace(/^\/+/, '');
  const out = clean === '' ? BASE : BASE + clean + (clean.endsWith('/') || clean.includes('.') ? '' : '/');
  return hash !== undefined ? `${out}#${hash}` : out;
}

/** Absolute URL for canonical / Open Graph tags. */
export function absUrl(path = ''): string {
  return new URL(url(path), import.meta.env.SITE).href;
}

/** True when `current` is the page for `href` (ignores hashes). */
export function isCurrent(current: string, href: string): boolean {
  const norm = (s: string) => s.split('#')[0].replace(/\/+$/, '') || '/';
  return norm(current) === norm(href);
}
