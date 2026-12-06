// Measures verifiable facts about every live project from its own checkout (../<slug>) and writes
// src/content/generated/facts.json. Nothing here is typed by hand: re-run `npm run scan` after a project changes.
//   - tests: number of test() / it() calls in tests/unit and tests/e2e
//   - bundle: gzipped size of the built JS and CSS in dist/
//   - runtime dependencies from package.json
//   - web platform features found in src/ (WebGL2, Canvas 2D, SVG, workers, GitHub API, ...)
import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';

const ROOT = resolve(import.meta.dirname, '..');
const projects = JSON.parse(readFileSync(join(ROOT, 'projects.json'), 'utf8'));

const walk = (dir, filter) => {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return name === 'node_modules' ? [] : walk(p, filter);
    return filter(p) ? [p] : [];
  });
};
const countTests = (dir) =>
  walk(dir, (p) => /\.test\.(ts|mjs|js)$/.test(p)).reduce((n, f) => n + (readFileSync(f, 'utf8').match(/^\s*(?:test|it)\s*\(/gm) || []).length, 0);

// Each feature: an id (used by the site for labels and the technology map) and the source pattern that proves it.
const FEATURES = [
  ['webgl2', /getContext\(\s*['"]webgl2['"]/],
  ['canvas2d', /getContext\(\s*['"]2d['"]/],
  ['svg', /createElementNS\([^)]*svg|<svg[\s>]/],
  ['workers', /new Worker\(/],
  ['github-api', /api\.github\.com/],
  ['local-storage', /localStorage/],
  ['indexeddb', /indexedDB/],
  ['web-audio', /AudioContext/],
  ['pointer-events', /pointerdown|PointerEvent/],
  ['keyboard', /keydown/],
  ['animation-loop', /requestAnimationFrame/],
  ['clipboard', /navigator\.clipboard/],
  ['file-api', /FileReader|showSaveFilePicker|new Blob\(/],
];

const facts = {};
for (const p of projects.filter((p) => p.status === 'live')) {
  const dir = resolve(ROOT, '..', p.slug);
  if (!existsSync(join(dir, 'package.json'))) {
    console.warn(`skip ${p.slug}: no checkout at ${dir}`);
    continue;
  }
  const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
  const src = walk(join(dir, 'src'), (f) => /\.(ts|tsx|js|mjs|css|html)$/.test(f)).map((f) => readFileSync(f, 'utf8'));
  const html = existsSync(join(dir, 'index.html')) ? readFileSync(join(dir, 'index.html'), 'utf8') : '';
  const all = src.join('\n') + html;
  const dist = join(dir, 'dist');
  const gz = (ext) => walk(dist, (f) => f.endsWith(ext)).reduce((n, f) => n + gzipSync(readFileSync(f)).length, 0);
  const sourceLines = walk(join(dir, 'src'), (f) => /\.ts$/.test(f)).reduce((n, f) => n + readFileSync(f, 'utf8').split('\n').length, 0);
  facts[p.slug] = {
    commits: Number(execSync('git rev-list --count HEAD', { cwd: dir }).toString().trim()),
    runtimeDependencies: Object.keys(pkg.dependencies ?? {}),
    devTools: Object.keys(pkg.devDependencies ?? {}).filter((d) => !d.startsWith('@types/')),
    unitTests: countTests(join(dir, 'tests/unit')),
    e2eTests: countTests(join(dir, 'tests/e2e')),
    jsGzipKB: Math.round((gz('.js') / 1024) * 10) / 10,
    cssGzipKB: Math.round((gz('.css') / 1024) * 10) / 10,
    typescriptLines: sourceLines,
    features: FEATURES.filter(([, re]) => re.test(all)).map(([id]) => id),
    languages: /lang=fr|'fr'|"fr"/.test(all) ? ['en', 'fr'] : ['en'],
    license: pkg.license ?? null,
  };
  console.log(p.slug, JSON.stringify(facts[p.slug]));
}
mkdirSync(join(ROOT, 'src/content/generated'), { recursive: true });
writeFileSync(join(ROOT, 'src/content/generated/facts.json'), JSON.stringify(facts, null, 2) + '\n');
console.log(`facts for ${Object.keys(facts).length} projects written`);
