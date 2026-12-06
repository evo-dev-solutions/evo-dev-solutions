// The studio's portfolio beyond the thirteen interactive products: mobile apps published on the App Store and
// Google Play, desktop software, systems work, AI tooling and developer tools. Store and repository data come
// from generated/catalog.json (scripts/scan-catalog.mjs); this file only groups and orders them. Platforms are
// the ones each store listing or README states, nothing more.
import catalogJson from './generated/catalog.json' with { type: 'json' };
import { live } from './projects';

export const WORK_KINDS = ['mobile', 'desktop', 'ai', 'systems', 'tools', 'web'] as const;
export type WorkKind = (typeof WORK_KINDS)[number];

export const PLATFORMS = ['ios', 'ipados', 'android', 'macos', 'windows', 'linux', 'web', 'cli', 'extension', 'bare-metal'] as const;
export type Platform = (typeof PLATFORMS)[number];

export interface Repo {
  id: string;
  name: string;
  url: string;
  homepage: string | null;
  stars: number;
  language: string | null;
  topics: string[];
  description: string;
  created: string;
  pushed: string;
  license: string | null;
}
interface StoreApp {
  store: 'app-store' | 'google-play';
  id: string;
  name: string;
  url: string;
  icon?: string;
  downloads?: string | null;
  devices?: string[];
}
interface Catalog {
  scannedAt: string;
  repos: Repo[];
  apps: { appStore: StoreApp[]; googlePlay: StoreApp[] };
}
export const catalog = catalogJson as Catalog;

export type LinkKind = 'app-store' | 'google-play' | 'source' | 'site';
export interface WorkItem {
  id: string;
  name: string;
  kind: WorkKind;
  platforms: Platform[];
  links: { kind: LinkKind; url: string }[];
  icon?: string;
  stars?: number;
  /** Google Play install band, as the store shows it (for example "5K+"). */
  downloads?: string;
  tech: string[];
  year: number;
}

const repo = (name: string) => {
  const r = catalog.repos.find((x) => x.name === name);
  if (!r) throw new Error(`catalog: missing repository ${name}`);
  return r;
};
const play = (id: string) => catalog.apps.googlePlay.find((a) => a.id === id);
const ios = (name: string) => catalog.apps.appStore.find((a) => a.name === name);

const fromRepo = (name: string, kind: WorkKind, platforms: Platform[], tech: string[], id = name.toLowerCase()): WorkItem => {
  const r = repo(name);
  const links: WorkItem['links'] = [{ kind: 'source', url: r.url }];
  // Homepages are linked over HTTPS only (GitHub Pages and the hosts in the catalogue all serve it).
  if (r.homepage && !r.homepage.includes('github.com')) links.unshift({ kind: 'site', url: r.homepage.replace(/^http:\/\//, 'https://') });
  return {
    id,
    name: displayName(name),
    kind,
    platforms,
    links,
    stars: r.stars,
    tech: [r.language ?? '', ...tech].filter(Boolean),
    year: Number(r.pushed.slice(0, 4)),
  };
};

const NAMES: Record<string, string> = {
  'pdf-editor-offline': 'PDF Editor (desktop)',
  'audio-capture': 'Audio Capture',
  'Storyboard-Studio': 'Storyboard Studio',
  klyndb: 'KlynDB',
  rustframe: 'RustFrame',
  marklight: 'Marklight',
  universe: 'Universe',
  droidless: 'Droidless',
  noOS: 'noOS',
  lightclaw: 'LightClaw',
  term_mcp_deepseek: 'Terminal MCP',
  'web-task-agent': 'Web Task Agent',
  'awesome-openclaw-examples': 'OpenClaw Examples',
  explainit: 'ExplainIt',
  'anthropic-web-client': 'Claude Web Client',
  'Regex-For-Humans': 'Regex for Humans',
  rusdox: 'RusDox',
  pyffmpegcore: 'PyFFmpegCore',
  rustdroid: 'RustDroid',
  docsmaker: 'Docsmaker',
  'text-to-powerpoint': 'Text to PowerPoint',
  audiodictations: 'AudioDictations',
  'School-Management-System-using-Laravel5.4': 'School Management System',
  'Ecommerce-System-using-Laravel5.4': 'E-commerce Platform',
  'EASY-ECHARTS-COMPONENTS-FOR-REACT': 'ECharts for React',
  'reselect-for-react': 'ReSelect for React',
};
const displayName = (name: string) => NAMES[name] ?? name;

const DESKTOP: Platform[] = ['windows', 'macos', 'linux'];

const app = (id: string, name: string, playId: string | null, iosName: string | null, extra: Platform[], tech: string[]): WorkItem => {
  const p = playId ? play(playId) : undefined;
  const a = iosName ? ios(iosName) : undefined;
  const platforms: Platform[] = [...((a?.devices ?? []) as Platform[]), ...(p ? (['android'] as Platform[]) : []), ...extra];
  const links: WorkItem['links'] = [];
  if (a) links.push({ kind: 'app-store', url: a.url });
  if (p) links.push({ kind: 'google-play', url: p.url });
  return { id, name, kind: 'mobile', platforms, links, icon: p?.icon ?? a?.icon, downloads: p?.downloads ?? undefined, tech, year: 2026 };
};

export const WORK: WorkItem[] = [
  // Mobile: published apps.
  app(
    'english-dictation',
    'English Dictation',
    'com.stackattack.audiodictation',
    'English Dictation Offline',
    [],
    ['Offline audio', 'Handwriting input'],
  ),
  app(
    'pdf-editor',
    'PDF Editor',
    'com.stackattack.localpdf',
    'PDF Editor: Offline, No Upload',
    ['macos'],
    ['On-device processing', 'Document scanning'],
  ),
  app('nano-cv', 'Nano CV', 'com.nanocv.app', null, [], ['PDF export', '46 languages']),
  app('dictado', 'Dictado', 'com.stackattack.audiodictationes', null, [], ['Offline audio']),
  app('lexicon', 'Lexicon', 'com.stackattack.lexicon', null, [], ['6 languages']),
  app('mova', 'MOVA', 'com.stackattack.mova', null, [], ['3D coach']),
  app('mindcraft', 'MINDCRAFT', 'com.stackattack.mindcraft', null, [], ['360 activities']),
  // Desktop software.
  fromRepo('MobaRust', 'desktop', DESKTOP, ['Tauri', 'SSH', 'SFTP']),
  fromRepo('Postly', 'desktop', [...DESKTOP, 'cli'], ['REST', 'GraphQL', 'gRPC']),
  fromRepo('klyndb', 'desktop', DESKTOP, ['Tauri', 'React', 'SQL']),
  fromRepo('pdf-editor-offline', 'desktop', [...DESKTOP, 'cli'], ['egui']),
  fromRepo('audio-capture', 'desktop', DESKTOP, ['egui', 'Whisper']),
  fromRepo('rustframe', 'desktop', DESKTOP, ['TypeScript', 'SQLite', 'WebView']),
  fromRepo('Rivet', 'desktop', DESKTOP, ['Tauri', 'React']),
  fromRepo('Storyboard-Studio', 'desktop', ['macos'], ['Tauri', 'PowerPoint']),
  fromRepo('marklight', 'desktop', [...DESKTOP, 'cli'], ['Tauri']),
  // Systems engineering.
  fromRepo('universe', 'systems', ['linux', 'macos'], ['JIT', 'x86-64', 'ARM64', 'RISC-V']),
  fromRepo('droidless', 'systems', ['macos'], ['Dalvik', 'DEX']),
  fromRepo('Rift', 'systems', ['macos'], ['OCI', 'Virtualization']),
  fromRepo('noOS', 'systems', ['bare-metal'], ['NASM', 'x86']),
  // AI and agents.
  fromRepo('lightclaw', 'ai', ['linux', 'macos'], ['Codex', 'Claude Code', 'Telegram']),
  fromRepo('FreeComputerUse', 'ai', ['web', 'cli'], ['Playwright', 'Multi-model']),
  fromRepo('term_mcp_deepseek', 'ai', ['cli'], ['MCP', 'JSON-RPC']),
  fromRepo('RAGify', 'ai', ['web'], ['FastAPI', 'RAG', 'Vector search']),
  fromRepo('web-task-agent', 'ai', ['cli'], ['MCP', 'Lightpanda']),
  fromRepo('RemotionVidCreator', 'ai', ['cli'], ['Remotion', 'React']),
  fromRepo('awesome-openclaw-examples', 'ai', ['web'], ['300 workflows']),
  fromRepo('explainit', 'ai', ['extension'], ['Chrome', 'Groq']),
  fromRepo('anthropic-web-client', 'ai', ['web'], ['Claude API']),
  // Developer tools.
  fromRepo('Regex-For-Humans', 'tools', ['web', 'cli'], []),
  fromRepo('Rjest', 'tools', ['cli'], ['Rust', 'Jest']),
  fromRepo('rusdox', 'tools', ['cli'], ['DOCX', 'PDF']),
  fromRepo('pyffmpegcore', 'tools', ['cli'], ['FFmpeg', 'Node.js']),
  fromRepo('rustdroid', 'tools', ['cli'], ['ADB', 'Android CI']),
  fromRepo('GrowthLab', 'tools', ['cli'], ['SEO']),
  fromRepo('Metra', 'tools', ['cli'], ['EXIF', 'RAW']),
  fromRepo('docsmaker', 'tools', ['cli'], ['Markdown']),
  fromRepo('text-to-powerpoint', 'tools', ['cli'], ['PPTX']),
  // Web platforms.
  fromRepo('audiodictations', 'web', ['web'], []),
  fromRepo('School-Management-System-using-Laravel5.4', 'web', ['web'], ['Laravel'], 'school-management'),
  fromRepo('Ecommerce-System-using-Laravel5.4', 'web', ['web'], ['Laravel'], 'ecommerce'),
  fromRepo('EASY-ECHARTS-COMPONENTS-FOR-REACT', 'web', ['web'], ['React', 'ECharts'], 'echarts-react'),
  fromRepo('reselect-for-react', 'web', ['web'], ['React']),
];

/** Large panels at the top of the work section, in this order. */
export const FEATURED_WORK = ['pdf-editor', 'mobarust', 'english-dictation', 'lightclaw'];

const installs = (band: string) => {
  const m = band.match(/^([\d.,]+)([KMB]?)\+$/);
  if (!m) return 0;
  return Number(m[1]!.replace(/,/g, '')) * ({ '': 1, K: 1e3, M: 1e6, B: 1e9 } as Record<string, number>)[m[2]!]!;
};

export const portfolioTotals = (() => {
  const apps = WORK.filter((w) => w.kind === 'mobile');
  const repos = WORK.filter((w) => w.links.some((l) => l.kind === 'source'));
  const platforms = new Set(WORK.flatMap((w) => w.platforms).filter((p) => !['cli', 'extension', 'bare-metal', 'ipados'].includes(p)));
  return {
    apps: apps.length,
    installs: apps.reduce((n, a) => n + installs(a.downloads ?? ''), 0),
    projects: repos.length + live.length,
    stars: catalog.repos.reduce((n, r) => n + r.stars, 0),
    platforms: platforms.size,
    scannedAt: catalog.scannedAt,
  };
})();
