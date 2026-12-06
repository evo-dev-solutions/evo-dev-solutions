// Assembles the single Netlify site: the portal at /, every live project at /<slug>/.
// Usage: node scripts/assemble.mjs [--skip-build]   (projects are expected in ../<slug>)
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = join(ROOT, 'site');
const ORIGIN = 'https://evo-dev-solutions.netlify.app';
const skipBuild = process.argv.includes('--skip-build');
const projects = JSON.parse(readFileSync(join(ROOT, 'projects.json'), 'utf8'));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
for (const f of ['styles.css', 'app.js', 'favicon.svg']) cpSync(join(ROOT, 'src', f), join(OUT, f));

const headers = [
  `/
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'`,
];
const live = [];

for (const p of projects.filter((p) => p.status === 'live')) {
  // Local sibling checkout when present (development), otherwise a fresh clone of the public repository (Netlify builds).
  let dir = resolve(ROOT, '..', p.slug);
  if (!existsSync(join(dir, 'package.json'))) {
    dir = join(ROOT, '.projects', p.slug);
    rmSync(dir, { recursive: true, force: true });
    execSync(`git clone --depth 1 https://github.com/${p.repo}.git ${JSON.stringify(dir)}`, { stdio: 'inherit' });
    execSync(existsSync(join(dir, 'package-lock.json')) ? 'npm ci --no-audit --no-fund' : 'npm install --no-audit --no-fund', { cwd: dir, stdio: 'inherit' });
  }
  if (!skipBuild || dir.includes('.projects')) execSync('npm run build', { cwd: dir, stdio: 'inherit' });
  const dist = join(dir, 'dist');
  cpSync(dist, join(OUT, p.slug), { recursive: true });
  // Re-scope the project's own _headers under its path (Netlify only reads the root file).
  const own = join(OUT, p.slug, '_headers');
  if (existsSync(own)) {
    headers.push(readFileSync(own, 'utf8').trim().replace(/^\/(\S*)$/gm, `/${p.slug}/$1`));
    rmSync(own);
  }
  live.push(p);
}

const cards = projects
  .map((p, i) => {
    const n = String(i + 1).padStart(2, '0');
    const isLive = p.status === 'live';
    const tag = isLive ? '<span class="tag" data-en="Live" data-fr="En ligne">Live</span>' : '<span class="tag" data-en="In the workshop" data-fr="En atelier">In the workshop</span>';
    const links = isLive
      ? `<div class="links"><a href="/${p.slug}/" data-demo="/${p.slug}/" data-en="Open the demo →" data-fr="Ouvrir la démo →">Open the demo →</a><a href="https://github.com/${esc(p.repo)}" target="_blank" rel="noopener" data-en="Source ↗" data-fr="Code ↗">Source ↗</a></div>`
      : '';
    return `        <article class="card ${isLive ? 'live' : 'soon'}">
          <span class="n">${n}</span>
          <h2>${esc(p.name)}</h2>
          <p data-en="${esc(p.en)}" data-fr="${esc(p.fr)}">${esc(p.en)}</p>
          ${tag}${links}
        </article>`;
  })
  .join('\n');

const html = readFileSync(join(ROOT, 'src', 'index.html'), 'utf8')
  .replace('{{CARDS}}', cards)
  .replace('{{LIVE}}', String(live.length))
  .replace('{{SOON}}', String(projects.length - live.length));
writeFileSync(join(OUT, 'index.html'), html);
writeFileSync(join(OUT, '_headers'), headers.join('\n') + '\n');
// No _redirects: Netlify rules ignore trailing slashes, so /x -> /x/ would loop; pretty URLs handle /x itself.
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${ORIGIN}/sitemap.xml\n`);
writeFileSync(
  join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    [{ slug: '' }, ...live].map((p) => `  <url><loc>${ORIGIN}/${p.slug ? p.slug + '/' : ''}</loc></url>`).join('\n') +
    `\n</urlset>\n`,
);
console.log(`site/ ready: portal + ${live.map((p) => '/' + p.slug + '/').join(', ')}`);
