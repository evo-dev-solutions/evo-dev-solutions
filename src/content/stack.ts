// The technology ecosystem, derived from the portfolio: a technology appears only if at least one public project
// uses it, judged from its repository language and topics (catalog.json), the stack noted in portfolio.ts, or the
// facts measured in the open-source products (facts.json).
import { WORK, catalog } from './portfolio';
import { facts, live } from './projects';
import type { TechCategory } from './types';

export interface Tech {
  id: string;
  name: string;
  category: TechCategory;
  projects: string[];
}

/** Every project with the words that describe its stack, lowercased. */
const entries = [
  ...WORK.map((w) => {
    const repo = catalog.repos.find((r) => r.url === w.links.find((l) => l.kind === 'source')?.url);
    return { name: w.name, words: [...w.tech, repo?.language ?? '', ...(repo?.topics ?? []), ...w.platforms].join(' ').toLowerCase() };
  }),
  ...live.map((p) => {
    const f = facts[p.slug];
    return {
      name: p.name,
      words: ['typescript', 'node', 'web', ...(f?.features ?? []), ...(f?.devTools ?? []), ...(f?.runtimeDependencies ?? [])].join(' ').toLowerCase(),
    };
  }),
];
const using = (...keys: string[]) =>
  entries.filter((e) => keys.some((k) => new RegExp(`(^|[\\s,(-])${k}($|[\\s,)-])`).test(e.words))).map((e) => e.name);

const ALL: Tech[] = [
  { id: 'rust', name: 'Rust', category: 'languages', projects: using('rust') },
  { id: 'typescript', name: 'TypeScript', category: 'languages', projects: using('typescript') },
  { id: 'python', name: 'Python', category: 'languages', projects: using('python') },
  { id: 'javascript', name: 'JavaScript', category: 'languages', projects: using('javascript') },
  { id: 'zig', name: 'Zig', category: 'languages', projects: using('zig') },
  { id: 'php', name: 'PHP', category: 'languages', projects: using('php') },
  { id: 'assembly', name: 'Assembly', category: 'languages', projects: using('assembly', 'nasm') },
  { id: 'tauri', name: 'Tauri', category: 'apps', projects: using('tauri') },
  { id: 'egui', name: 'egui', category: 'apps', projects: using('egui') },
  { id: 'ios', name: 'iOS & iPadOS', category: 'apps', projects: using('ios') },
  { id: 'android', name: 'Android', category: 'apps', projects: using('android') },
  { id: 'desktop', name: 'Windows · macOS · Linux', category: 'apps', projects: using('windows') },
  { id: 'react', name: 'React', category: 'web', projects: using('react') },
  { id: 'vue', name: 'Vue', category: 'web', projects: using('vue') },
  { id: 'laravel', name: 'Laravel', category: 'web', projects: using('laravel') },
  { id: 'webgl2', name: 'WebGL2', category: 'web', projects: using('webgl2') },
  { id: 'canvas', name: 'Canvas & SVG', category: 'web', projects: using('canvas2d', 'svg') },
  {
    id: 'llm',
    name: 'LLM APIs',
    category: 'ai',
    projects: using('claude', 'anthropic', 'openai', 'deepseek', 'groq', 'openrouter', 'multi-model', 'llm'),
  },
  { id: 'mcp', name: 'Model Context Protocol', category: 'ai', projects: using('mcp', 'mcp-server') },
  {
    id: 'agents',
    name: 'AI agents',
    category: 'ai',
    projects: using('ai-agents', 'ai-agent', 'agent-orchestration', 'coding-agents', 'browser-agent'),
  },
  { id: 'rag', name: 'RAG & vector search', category: 'ai', projects: using('rag', 'vector-search') },
  { id: 'sql', name: 'SQL databases', category: 'ai', projects: using('sqlite', 'postgresql', 'mysql', 'sql') },
  { id: 'fastapi', name: 'FastAPI', category: 'infra', projects: using('fastapi') },
  {
    id: 'containers',
    name: 'Containers & virtualization',
    category: 'infra',
    projects: using('oci', 'virtualization', 'container-runtime', 'virtual-machine'),
  },
  { id: 'cicd', name: 'CI/CD', category: 'infra', projects: using('cicd', 'ci-cd', 'github-actions', 'continuous-integration') },
  { id: 'ssh', name: 'SSH & networking', category: 'infra', projects: using('ssh', 'sftp', 'grpc', 'websocket') },
  { id: 'jit', name: 'JIT & binary translation', category: 'infra', projects: using('jit', 'binary-translation', 'dalvik') },
  { id: 'playwright', name: 'Playwright', category: 'quality', projects: using('playwright') },
  { id: 'testing', name: 'Automated testing', category: 'quality', projects: using('testing', 'test-runner', 'tsx', 'playwright') },
  { id: 'eslint', name: 'ESLint & Prettier', category: 'quality', projects: using('eslint', 'prettier') },
  { id: 'local-first', name: 'Local-first & offline', category: 'quality', projects: using('local-first', 'offline-first', 'offline') },
];

export const STACK = ALL.filter((t) => t.projects.length > 0);
