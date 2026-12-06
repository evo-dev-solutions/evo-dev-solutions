// Registry of translations. To add a language: create <code>.ts implementing Dict and the project copy,
// add it to LOCALES in types.ts and register it here. TypeScript reports every missing string.
import { records } from '../projects';
import { LOCALES, type Dict, type Locale, type ProjectCopy } from '../types';
import * as en from './en';
import * as fr from './fr';
import * as ar from './ar';
import * as es from './es';
import * as de from './de';
import * as it from './it';
import * as pt from './pt';
import * as zh from './zh';
import * as ja from './ja';
import * as es419 from './es-419';
import * as sv from './sv';
import * as no from './no';

export interface LocaleData {
  dict: Dict;
  projects: Record<string, ProjectCopy>;
  soon: Record<string, string>;
}

const DATA: Record<Locale, LocaleData> = { en, fr, it, pt, es, 'es-419': es419, ar, de, sv, no, ja, zh };

export const locales = LOCALES;
export const data = (l: Locale) => DATA[l];

/** One-line summary of a project in a language: projects.json is the source for English and French. */
export const summaryOf = (l: Locale, slug: string) => {
  const r = records.find((p) => p.slug === slug);
  if (!r) throw new Error(`unknown project ${slug}`);
  if (l === 'en') return r.en;
  if (l === 'fr') return r.fr;
  return r.status === 'live' ? DATA[l].projects[slug]!.summary : DATA[l].soon[slug]!;
};
