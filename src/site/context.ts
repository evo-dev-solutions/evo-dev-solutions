import type { LocaleData } from '../content/i18n';
import type { Locale } from '../content/types';

/** Hashed asset URLs produced by the build. */
export interface Assets {
  css: string;
  js: string;
  theme: string;
}

export interface Ctx extends LocaleData {
  l: Locale;
  assets: Assets;
}

export interface Page {
  /** URL path, e.g. /fr/work/codecity/ */
  path: string;
  title: string;
  description: string;
  body: string;
  /** Same page in every language (for hreflang); omitted for pages outside the locale tree. */
  alternates?: Partial<Record<Locale, string>>;
  image?: string;
  noindex?: boolean;
  jsonLd?: object[];
  bodyClass?: string;
}
