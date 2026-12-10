// Builds the studio website into dist/: client bundles (esbuild, code-split), one CSS file, and every page
// pre-rendered in every language. scripts/assemble.mjs then adds the live products under /<slug>/.
// Usage: tsx scripts/build.ts [--watch]
import * as esbuild from 'esbuild';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, watch, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { data, locales } from '../src/content/i18n/index.ts';
import { live } from '../src/content/projects.ts';
import { SERVICES } from '../src/content/services.ts';
import { ARTICLES } from '../src/content/articles.ts';
import { ORIGIN } from '../src/content/studio.ts';
import type { Ctx, Page } from '../src/site/context.ts';
import { heroGlyph } from '../src/site/art.ts';
import { layout } from '../src/site/layout.ts';
import * as pages from '../src/site/pages.ts';
import { absolute, fileFor } from '../src/site/urls.ts';

const ROOT = resolve(import.meta.dirname, '..');
const DIST = join(ROOT, 'dist');
const isWatch = process.argv.includes('--watch');

const hash = (s: string | Buffer) => createHash('sha256').update(s).digest('hex').slice(0, 10);

async function build() {
  const started = Date.now();

  rmSync(DIST, { recursive: true, force: true });
  mkdirSync(join(DIST, 'assets'), { recursive: true });

  // 1. JavaScript: the main module (with lazy chunks for the hero, explorer, lab, ecosystem, inquiry)
  //    and the tiny blocking theme script that prevents a flash of the wrong theme.
  const common: esbuild.BuildOptions = {
    bundle: true,
    minify: process.env.NOMIN ? false : true,
    sourcemap: true,
    target: ['es2022', 'chrome100', 'safari15.4', 'firefox100'],
    legalComments: 'eof',
    logLevel: 'warning',
    metafile: true,
  };
  const main = await esbuild.build({
    ...common,
    entryPoints: { main: join(ROOT, 'src/client/main.ts') },
    format: 'esm',
    splitting: true,
    outdir: join(DIST, 'assets'),
    entryNames: '[name]-[hash]',
    chunkNames: 'chunks/[name]-[hash]',
  });
  const theme = await esbuild.build({
    ...common,
    sourcemap: false,
    entryPoints: { theme: join(ROOT, 'src/client/theme.ts') },
    format: 'iife',
    outdir: join(DIST, 'assets'),
    entryNames: '[name]-[hash]',
  });
  const entry = (meta: esbuild.Metafile, name: string) => Object.keys(meta.outputs).find((o) => o.includes(`assets/${name}-`) && o.endsWith('.js'))!;
  const toUrl = (p: string) => p.replace(/^.*?assets\//, '/assets/');

  // 2. CSS: every file of src/styles in name order, minified, content-hashed.
  const cssDir = join(ROOT, 'src/styles');
  const css = readdirSync(cssDir)
    .filter((f) => f.endsWith('.css'))
    .sort()
    .map((f) => `/* ${f} */\n` + readFileSync(join(cssDir, f), 'utf8'))
    .join('\n');
  const minCss = (
    await esbuild.transform(css, { loader: 'css', minify: process.env.NOMIN ? false : true, target: ['chrome100', 'safari15.4', 'firefox100'] })
  ).code;
  const cssName = `/assets/site-${hash(minCss)}.css`;
  writeFileSync(join(DIST, cssName), minCss);

  const assets = { css: cssName, js: toUrl(entry(main.metafile!, 'main')), theme: toUrl(entry(theme.metafile!, 'theme')) };

  // 3. Static files.
  cpSync(join(ROOT, 'src/public'), DIST, { recursive: true });
  // Hero drawings, sampled by the particle hero (and shown as the still fallback).
  mkdirSync(join(DIST, 'art'), { recursive: true });
  for (const s of SERVICES) writeFileSync(join(DIST, 'art', `hero-${s.id}.svg`), heroGlyph(s.id));

  // 4. Pages.
  const written: Page[] = [];
  const write = (ctx: Ctx, page: Page) => {
    const file = join(DIST, fileFor(page.path));
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, layout(ctx, page));
    written.push(page);
  };
  for (const l of locales) {
    const ctx: Ctx = { l, assets, ...data(l) };
    write(ctx, pages.homePage(ctx));
    for (const p of live) write(ctx, pages.workPage(ctx, p.slug));
    for (const s of SERVICES) write(ctx, pages.servicePage(ctx, s.id));
    write(ctx, pages.thanksPage(ctx));
  }
  // Articles: written in English and French only (other languages link to the English ones).
  for (const l of ['en', 'fr'] as const) {
    const ctx: Ctx = { l, assets, ...data(l) };
    write(ctx, pages.articlesIndexPage(ctx));
    for (const a of ARTICLES) write(ctx, pages.articlePage(ctx, a.slug));
  }
  const en: Ctx = { l: 'en', assets, ...data('en') };
  write(en, pages.notFoundPage(en));

  // 5. Sitemap (with hreflang alternates), robots, manifest.
  const urls = written
    .filter((p) => !p.noindex)
    .map((p) => {
      const alts = Object.entries(p.alternates ?? {})
        .map(([l, path]) => `    <xhtml:link rel="alternate" hreflang="${data(l as Ctx['l']).dict.tag}" href="${absolute(path!)}"/>`)
        .join('\n');
      return `  <url>\n    <loc>${absolute(p.path)}</loc>\n${alts}\n  </url>`;
    });
  const demos = live.map((p) => `  <url><loc>${ORIGIN}/${p.slug}/</loc></url>`);
  writeFileSync(
    join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${[...urls, ...demos].join('\n')}\n</urlset>\n`,
  );
  writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /thanks/\nSitemap: ${ORIGIN}/sitemap.xml\n`);
  writeFileSync(
    join(DIST, 'site.webmanifest'),
    JSON.stringify(
      {
        name: 'EvoDev Solutions',
        short_name: 'EvoDev',
        start_url: '/',
        display: 'browser',
        background_color: '#0a1426',
        theme_color: '#0a1426',
        icons: [
          { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
          { src: '/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/brand/icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
      null,
      2,
    ),
  );

  // 6. Security headers, scoped to the website's own paths: each live product keeps its own policy
  //    (two Content-Security-Policy headers on one response would both apply and break the products).
  const csp = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self' https://docs.google.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' https://docs.google.com",
    "frame-ancestors 'none'",
    'upgrade-insecure-requests',
  ].join('; ');
  const security = [
    'X-Content-Type-Options: nosniff',
    'Referrer-Policy: strict-origin-when-cross-origin',
    'Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()',
    'Cross-Origin-Opener-Policy: same-origin',
    'Strict-Transport-Security: max-age=31536000',
    `Content-Security-Policy: ${csp}`,
  ];
  const pagePaths = [
    '/',
    '/index.html',
    '/404.html',
    '/work/*',
    '/services/*',
    '/articles/*',
    '/thanks/*',
    ...locales.filter((l) => l !== 'en').map((l) => `/${l}/*`),
  ];
  const headers = [
    ...pagePaths.map((p) => `${p}\n  ${security.join('\n  ')}`),
    `/assets/*\n  X-Content-Type-Options: nosniff\n  Cache-Control: public, max-age=31536000, immutable`,
    `/fonts/*\n  Cache-Control: public, max-age=31536000, immutable`,
    `/shots/*\n  Cache-Control: public, max-age=604800`,
    `/og/*\n  Cache-Control: public, max-age=604800`,
    `/art/*\n  Cache-Control: public, max-age=604800`,
    `/apps/*\n  Cache-Control: public, max-age=604800`,
  ];
  writeFileSync(join(DIST, '_headers'), headers.join('\n') + '\n');

  console.log(`dist/ ready: ${written.length} pages in ${locales.length} languages, ${Date.now() - started} ms`);
}

if (isWatch) {
  // Each rebuild runs in a fresh process, so every changed module (content, templates) is re-read.
  const once = () => spawn(process.execPath, [...process.execArgv, import.meta.filename], { stdio: 'inherit' });
  once();
  let timer: NodeJS.Timeout | undefined;
  watch(join(ROOT, 'src'), { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(once, 150);
  });
  console.log('watching src/ …');
} else {
  await build();
}
