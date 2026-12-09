// Project catalogue: projects.json (status, repository, English and French summaries) joined with the measured
// facts (generated/facts.json) and the presentation metadata below. Nothing in this file is a claim about results.
import raw from '../../projects.json' with { type: 'json' };
import factsJson from './generated/facts.json' with { type: 'json' };
import type { FeatureId, ProjectKind } from './types';

export interface ProjectRecord {
  slug: string;
  name: string;
  status: 'live' | 'soon';
  repo?: string;
  en: string;
  fr: string;
}

export interface Facts {
  commits: number;
  runtimeDependencies: string[];
  devTools: string[];
  unitTests: number;
  e2eTests: number;
  jsGzipKB: number;
  cssGzipKB: number;
  typescriptLines: number;
  features: FeatureId[];
  languages: string[];
  license: string | null;
}

export const records = raw as ProjectRecord[];
export const facts = factsJson as Record<string, Facts>;

/** How each live project is grouped in the gallery. */
export const KIND: Record<string, ProjectKind> = {
  codecity: 'tools',
  devdna: 'tools',
  'web-xray': 'tools',
  systemlab: 'systems',
  agentoffice: 'systems',
  netvision: 'systems',
  trafficlab: 'systems',
  'physics-universe': 'systems',
  'computer-inside': 'learning',
  'earth-timeline': 'learning',
  'git-universe': 'learning',
  'sql-xray': 'learning',
  algoverse: 'learning',
  'ai-inside': 'learning',
  evoos: 'systems',
};

/** Shown as large panels, in this order; the others follow in the index. */
export const FEATURED = ['codecity', 'systemlab', 'netvision', 'agentoffice'];

/** Hues used to tint a project's visuals (hero point cloud labels, case-study accents). */
export const HUE: Record<string, number> = {
  codecity: 196,
  devdna: 300,
  systemlab: 205,
  agentoffice: 28,
  netvision: 165,
  'computer-inside': 262,
  'earth-timeline': 190,
  'physics-universe': 14,
  'git-universe': 8,
  'sql-xray': 200,
  trafficlab: 42,
  'web-xray': 170,
  algoverse: 270,
  'ai-inside': 284,
  evoos: 192,
};

export const live = records.filter((p) => p.status === 'live');
export const soon = records.filter((p) => p.status === 'soon');
export const ordered = [...FEATURED.map((s) => live.find((p) => p.slug === s)!), ...live.filter((p) => !FEATURED.includes(p.slug))];

export const totals = (() => {
  const f = Object.values(facts);
  return {
    live: live.length,
    soon: soon.length,
    tests: f.reduce((n, x) => n + x.unitTests + x.e2eTests, 0),
    lines: f.reduce((n, x) => n + x.typescriptLines, 0),
    zeroDeps: f.filter((x) => x.runtimeDependencies.length === 0).length,
    bilingual: f.filter((x) => x.languages.includes('fr')).length,
  };
})();

export const demoUrl = (slug: string, locale: string) => `/${slug}/${locale === 'fr' ? '?lang=fr' : ''}`;
export const repoUrl = (p: ProjectRecord) => (p.repo ? `https://github.com/${p.repo}` : null);
