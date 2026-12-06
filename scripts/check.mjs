// Static checks on the built website. Usage: node scripts/check.mjs [dir]
// dir = site (assembled, products included) when it exists, otherwise dist (studio website only).
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dir = process.argv[2] ?? (existsSync('site/index.html') ? 'site' : 'dist');
const projects = JSON.parse(readFileSync('projects.json', 'utf8'));
const live = projects.filter((p) => p.status === 'live').map((p) => p.slug);
const assembled = live.every((s) => existsSync(join(dir, s, 'index.html')));
const LOCALE_COUNT = readdirSync(dir).filter((d) => /^[a-z]{2}(-\d{3})?$/.test(d) && existsSync(join(dir, d, 'index.html'))).length + 1;
const errors = [];
const fail = (page, msg) => errors.push(`${page}: ${msg}`);

if (projects.length !== new Set(projects.map((p) => p.slug)).size) fail('projects.json', 'duplicate slugs');
for (const p of projects) if (!p.en || !p.fr) fail('projects.json', `${p.slug} needs English and French text`);

// Every page of the studio website (product folders are their own sites and have their own checks).
const pages = [];
const walk = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    const rel = relative(dir, p);
    if (live.includes(rel.split('/')[0]) || rel.startsWith('assets')) continue;
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith('.html')) pages.push(rel);
  }
};
walk(dir);

const resolves = (href) => {
  const path = decodeURI(href.split(/[?#]/)[0]);
  if (!assembled && live.some((s) => path === `/${s}/` || path.startsWith(`/${s}/`))) return true;
  const f = join(dir, path);
  return (existsSync(f) && statSync(f).isFile()) || existsSync(join(f, 'index.html'));
};

const sitemap = readFileSync(join(dir, 'sitemap.xml'), 'utf8');
let indexable = 0;
for (const page of pages) {
  const html = readFileSync(join(dir, page), 'utf8');
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) fail(page, `${h1} <h1> elements`);
  if (/\sstyle="/.test(html)) fail(page, 'inline style attribute (blocked by the CSP)');
  for (const m of html.matchAll(/<script\b([^>]*)>/g)) if (!/\bsrc=/.test(m[1]) && !/application\/ld\+json/.test(m[1])) fail(page, 'inline script');
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
    } catch {
      fail(page, 'invalid JSON-LD');
    }
  }
  if (!/<html lang="[^"]+" dir="(ltr|rtl)"/.test(html)) fail(page, 'missing lang/dir');
  if (page.startsWith('ar/') && !html.includes('dir="rtl"')) fail(page, 'Arabic page is not RTL');
  if (!/<title>[^<]{10,}<\/title>/.test(html)) fail(page, 'missing or short title');
  // Length is weighted: a CJK character carries about as much as two Latin ones.
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  const weight = [...desc].reduce((n, ch) => n + (/[\u3000-\u9fff\uff00-\uffef]/.test(ch) ? 2 : 1), 0);
  if (weight < 40) fail(page, 'missing or short description');
  const noindex = html.includes('name="robots" content="noindex"');
  if (!noindex) {
    indexable++;
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (!canonical) fail(page, 'no canonical');
    else if (!sitemap.includes(`<loc>${canonical}</loc>`)) fail(page, `canonical not in sitemap: ${canonical}`);
    const alternates = (html.match(/rel="alternate" hreflang=/g) ?? []).length;
    if (alternates !== LOCALE_COUNT + 1) fail(page, `${alternates} hreflang links (expected ${LOCALE_COUNT} languages + x-default)`);
  }
  for (const m of html.matchAll(/<img\b([^>]*)>/g)) {
    if (!/\salt="/.test(m[1])) fail(page, `img without alt: ${m[1].slice(0, 60)}`);
    if (!/\swidth="\d+"/.test(m[1]) || !/\sheight="\d+"/.test(m[1])) fail(page, `img without width/height: ${m[1].slice(0, 60)}`);
  }
  const og = html.match(/<meta property="og:image" content="https?:\/\/[^/]+(\/[^"]+)"/)?.[1];
  if (og && !resolves(og)) fail(page, `missing og:image ${og}`);
  for (const m of html.matchAll(/\s(?:href|src)="(\/[^"]*)"/g)) if (!resolves(m[1])) fail(page, `broken link ${m[1]}`);
  for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g))
    if (!/rel="[^"]*noopener/.test(m[0])) fail(page, `target=_blank without rel=noopener: ${m[0].slice(0, 80)}`);
}

const headers = readFileSync(join(dir, '_headers'), 'utf8');
if (!/^\/\n(?:\s+.+\n)*?\s+Content-Security-Policy: default-src 'self'/m.test(headers)) fail('_headers', 'no CSP on /');
if (/^\/\*$/m.test(headers)) fail('_headers', 'a rule on /* would add a second CSP to every product');
if (assembled) for (const s of live) if (!headers.includes(`/${s}/`)) fail('_headers', `${s} lost its security headers`);

if (errors.length) {
  console.error(errors.slice(0, 60).join('\n'));
  console.error(`\n${errors.length} problem(s) in ${dir}/`);
  process.exit(1);
}
console.log(`${dir}/ OK: ${pages.length} pages (${indexable} indexable), ${assembled ? `${live.length} products mounted` : 'products not mounted'}`);
