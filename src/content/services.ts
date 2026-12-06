// Capability areas. `proof` lists shipped work that demonstrates the capability in public: portfolio items
// (portfolio.ts) or open-source products live on this site (projects.ts), resolved by id.
import { WORK } from './portfolio';
import { live } from './projects';
import type { ServiceId } from './types';

export const SERVICES: { id: ServiceId; proof: string[] }[] = [
  { id: 'web', proof: ['ragify', 'school-management', 'ecommerce', 'codecity', 'systemlab'] },
  { id: 'mobile', proof: ['english-dictation', 'pdf-editor', 'nano-cv', 'mova', 'lexicon'] },
  { id: 'desktop', proof: ['mobarust', 'postly', 'klyndb', 'pdf-editor-offline', 'audio-capture'] },
  { id: 'ai', proof: ['lightclaw', 'freecomputeruse', 'ragify', 'term_mcp_deepseek', 'agentoffice'] },
  { id: 'cloud', proof: ['rivet', 'rift', 'systemlab', 'netvision', 'postly'] },
  { id: 'systems', proof: ['universe', 'droidless', 'noos', 'rift', 'rjest'] },
  { id: 'automation', proof: ['rusdox', 'pyffmpegcore', 'regex-for-humans', 'rustdroid', 'remotionvidcreator'] },
  { id: 'design', proof: ['mova', 'codecity', 'earth-timeline', 'storyboard-studio', 'nano-cv'] },
];

export interface ProofRef {
  id: string;
  name: string;
  /** Where the proof link goes: a case study for open-source products, the first public link otherwise. */
  href: string | null;
  external: boolean;
}
export const resolveProof = (id: string, caseStudy: (slug: string) => string): ProofRef => {
  const p = live.find((x) => x.slug === id);
  if (p) return { id, name: p.name, href: caseStudy(id), external: false };
  const w = WORK.find((x) => x.id === id);
  if (!w) throw new Error(`services: unknown proof ${id}`);
  return { id, name: w.name, href: w.links[0]?.url ?? null, external: true };
};
