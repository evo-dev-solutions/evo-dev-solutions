// URL scheme: English at the root, other languages under /<locale>/. Live products keep their own /<slug>/ paths.
import { ORIGIN } from '../content/studio';
import type { Locale } from '../content/types';

export const prefix = (l: Locale) => (l === 'en' ? '' : `/${l}`);
export const homePath = (l: Locale) => `${prefix(l)}/`;
export const workPath = (l: Locale, slug: string) => `${prefix(l)}/work/${slug}/`;
export const servicePath = (l: Locale, id: string) => `${prefix(l)}/services/${id}/`;
export const articlesPath = (l: Locale) => `${prefix(l)}/articles/`;
export const articlePath = (l: Locale, slug: string) => `${prefix(l)}/articles/${slug}/`;
export const thanksPath = (l: Locale) => `${prefix(l)}/thanks/`;
export const absolute = (path: string) => `${ORIGIN}${path}`;

/** The same page in another language: swaps the locale prefix of a path built by the helpers above. */
export const translatePath = (path: string, from: Locale, to: Locale) => {
  const rest = from === 'en' ? path : path.slice(prefix(from).length) || '/';
  return `${prefix(to)}${rest}`;
};

/** Output file for a page path (pretty URLs: /fr/work/x/ -> fr/work/x/index.html). */
export const fileFor = (path: string) => (path.endsWith('/') ? `${path.slice(1)}index.html` : path.slice(1));
