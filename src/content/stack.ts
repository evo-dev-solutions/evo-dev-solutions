// The technology ecosystem, derived from the measured facts: a technology appears only if at least one public
// project uses it, and the projects listed for it are the ones where the scanner found it.
import { facts, live } from './projects';
import type { FeatureId, TechCategory } from './types';

export interface Tech {
  id: string;
  name: string;
  category: TechCategory;
  projects: string[];
}

const all = live.map((p) => p.slug);
const withFeature = (f: FeatureId) => all.filter((s) => facts[s]?.features.includes(f));
const withTool = (t: string) => all.filter((s) => facts[s]?.devTools.includes(t) || facts[s]?.runtimeDependencies.includes(t));

// Verified per repository (tsconfig strict, .github/workflows, CSP in _headers): see DECISIONS.md.
const everywhere = all.filter((s) => facts[s]);

const ALL: Tech[] = [
  { id: 'typescript', name: 'TypeScript (strict)', category: 'language', projects: withTool('typescript') },
  { id: 'node', name: 'Node.js', category: 'language', projects: everywhere },
  { id: 'esbuild', name: 'esbuild', category: 'language', projects: withTool('esbuild') },
  { id: 'webgl2', name: 'WebGL2', category: 'graphics', projects: withFeature('webgl2') },
  { id: 'canvas2d', name: 'Canvas 2D', category: 'graphics', projects: withFeature('canvas2d') },
  { id: 'svg', name: 'SVG', category: 'graphics', projects: withFeature('svg') },
  { id: 'd3-hierarchy', name: 'd3-hierarchy', category: 'graphics', projects: withTool('d3-hierarchy') },
  { id: 'workers', name: 'Web Workers', category: 'platform', projects: withFeature('workers') },
  { id: 'pointer', name: 'Pointer events', category: 'platform', projects: withFeature('pointer-events') },
  { id: 'clipboard', name: 'Clipboard API', category: 'platform', projects: withFeature('clipboard') },
  { id: 'file', name: 'File & Blob APIs', category: 'platform', projects: withFeature('file-api') },
  { id: 'storage', name: 'Web Storage', category: 'platform', projects: withFeature('local-storage') },
  { id: 'playwright', name: 'Playwright', category: 'quality', projects: withTool('playwright') },
  { id: 'node-test', name: 'node:test', category: 'quality', projects: withTool('tsx') },
  { id: 'eslint', name: 'ESLint', category: 'quality', projects: withTool('eslint') },
  { id: 'prettier', name: 'Prettier', category: 'quality', projects: withTool('prettier') },
  { id: 'actions', name: 'GitHub Actions', category: 'quality', projects: everywhere },
  { id: 'github-api', name: 'GitHub REST API', category: 'data', projects: withFeature('github-api') },
  { id: 'anthropic', name: 'Anthropic API', category: 'data', projects: ['agentoffice'] },
  { id: 'linkedom', name: 'linkedom', category: 'data', projects: withTool('linkedom') },
  { id: 'netlify', name: 'Netlify', category: 'delivery', projects: everywhere },
  { id: 'csp', name: 'Content Security Policy', category: 'delivery', projects: everywhere },
];

export const STACK = ALL.filter((t) => t.projects.length > 0);
