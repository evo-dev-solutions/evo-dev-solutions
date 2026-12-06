// Assembles the single website (published to GitHub Pages by evo-dev-solutions/evo-dev-solutions.github.io): the studio website at / (built into dist/ by scripts/build.ts) and every
// live product at /<slug>/. Usage: node scripts/assemble.mjs [--skip-build]
// Products are taken from a sibling checkout (../<slug>) when present, otherwise cloned from their public repository.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = join(ROOT, 'site');
const DIST = join(ROOT, 'dist');
const skipBuild = process.argv.includes('--skip-build');
const projects = JSON.parse(readFileSync(join(ROOT, 'projects.json'), 'utf8'));

// 1. The studio website.
execSync('npx tsx scripts/build.ts', { cwd: ROOT, stdio: 'inherit' });
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(DIST, OUT, { recursive: true });
// Source maps stay out of production.
execSync(`find ${JSON.stringify(join(OUT, 'assets'))} -name '*.map' -delete`);

// 2. The products. Each keeps its own security headers, re-scoped under its path (Netlify reads only the root file).
const headers = [readFileSync(join(OUT, '_headers'), 'utf8').trim()];
const mounted = [];
for (const p of projects.filter((p) => p.status === 'live')) {
  let dir = resolve(ROOT, '..', p.slug);
  if (!existsSync(join(dir, 'package.json'))) {
    dir = join(ROOT, '.projects', p.slug);
    rmSync(dir, { recursive: true, force: true });
    execSync(`git clone --depth 1 https://github.com/${p.repo}.git ${JSON.stringify(dir)}`, { stdio: 'inherit' });
    execSync(existsSync(join(dir, 'package-lock.json')) ? 'npm ci --no-audit --no-fund' : 'npm install --no-audit --no-fund', {
      cwd: dir,
      stdio: 'inherit',
    });
  }
  if (!skipBuild || dir.includes('.projects')) execSync('npm run build', { cwd: dir, stdio: 'inherit' });
  cpSync(join(dir, 'dist'), join(OUT, p.slug), { recursive: true });
  const own = join(OUT, p.slug, '_headers');
  if (existsSync(own)) {
    headers.push(
      readFileSync(own, 'utf8')
        .trim()
        .replace(/^\/(\S*)$/gm, `/${p.slug}/$1`),
    );
    rmSync(own);
  }
  mounted.push(p.slug);
}
writeFileSync(join(OUT, '_headers'), headers.join('\n\n') + '\n');
// No _redirects: Netlify rules ignore trailing slashes, so /x -> /x/ would loop; pretty URLs handle /x itself.
console.log(`site/ ready: studio website + ${mounted.length} products (${mounted.map((s) => '/' + s + '/').join(' ')})`);
