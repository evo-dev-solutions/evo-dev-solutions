// Brand assets of the official logo (docs/brand-logo.jpg, docs/CHARTE-GRAPHIQUE.md): an italic ED monogram,
// the E in ink and the D in a blue gradient crossed by a swoosh; "EvoDev" in ink, "Solutions" in blue, and the
// slogan between two blue rules.
// Sources: scripts/brand-src/mark.json (the monogram, traced from the logo with potrace) and
// scripts/brand-src/text-*.svg (the name and slogan, outlined in Montserrat).
// Writes every file of src/public/brand/, /favicon.svg, /apple-touch-icon.png and src/site/logo.generated.ts.
// Usage: node scripts/brand.mjs   (needs Playwright's Chromium)
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';

export const BRAND = {
  ink: '#161C26',
  blue: '#1F4E91',
  blueBright: '#3474D0',
  blueDeep: '#0E2A57',
  // On dark grounds: the ink becomes near-white and the blues are lifted (charter, dark version).
  inkOnDark: '#F2F5F9',
  blueOnDark: '#6FA3F0',
  night: '#10151D',
};
const ROOT = resolve(import.meta.dirname, '..');
const SRC = join(ROOT, 'scripts/brand-src');
const DIR = join(ROOT, 'src/public/brand');
const M = JSON.parse(readFileSync(join(SRC, 'mark.json'), 'utf8'));

const browser = await chromium.launch();
const page = await browser.newPage();

// Tight bounds of the traced monogram, in the trace's own coordinates.
const raw = `<svg xmlns="http://www.w3.org/2000/svg"><g transform="${M.transform}">${[...M.ink, ...M.blue].map((d) => `<path d="${d}"/>`).join('')}</g></svg>`;
await page.setContent(raw);
const [bx, by, bw, bh] = await page.evaluate(() => {
  const g = document.querySelector('g');
  const r = g.getBoundingClientRect();
  const s = document.querySelector('svg').getBoundingClientRect();
  return [r.x - s.x, r.y - s.y, r.width, r.height].map((v) => Math.round(v * 10) / 10);
});
const VB = `${bx} ${by} ${bw} ${bh}`;

/** The monogram as SVG content. ids must be unique per document when several marks share a page. */
const markBody = ({ ink, top, mid, bottom, id }) =>
  `<defs><linearGradient id="${id}" x1="0" y1="1" x2="0.15" y2="0"><stop offset="0" stop-color="${top}"/><stop offset=".55" stop-color="${mid}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>` +
  `<g transform="${M.transform}"><g class="logo__e" fill="${ink}">${M.ink.map((d) => `<path d="${d}"/>`).join('')}</g>` +
  `<g class="logo__d" fill="url(#${id})">${M.blue.map((d) => `<path d="${d}"/>`).join('')}</g></g>`;
const LIGHT = { ink: BRAND.ink, top: BRAND.blueBright, mid: BRAND.blue, bottom: BRAND.blueDeep };
const DARK = { ink: BRAND.inkOnDark, top: '#9CC2F7', mid: BRAND.blueOnDark, bottom: BRAND.blueBright };

const markSvg = (c, pad = 0.06) => {
  const p = bh * pad;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${bx - p} ${by - p} ${bw + 2 * p} ${bh + 2 * p}" role="img" aria-label="EvoDev Solutions"><title>EvoDev Solutions</title>${markBody({ ...c, id: 'ed' })}</svg>\n`;
};

/** A lockup: the old text outlines with the new monogram placed where the old one stood (height 258 at y 262). */
function lockup(file, dark) {
  let s = readFileSync(join(SRC, file), 'utf8');
  const h = 258;
  const k = h / bh;
  const x = 778 - (bw * k) / 2; // centred on the name
  s = s.replace(
    /<g transform="[^"]+">.*?<\/g>/s,
    `<g transform="translate(${x.toFixed(1)} 262) scale(${k.toFixed(5)}) translate(${-bx} ${-by})">${markBody({ ...(dark ? DARK : LIGHT), id: 'ed' })}</g>`,
  );
  const [head, tail] = s.split(/<\/g><\/g><\/g>/);
  let body = tail
    .replace(/fill="#222931"/g, `fill="${dark ? BRAND.inkOnDark : BRAND.ink}"`)
    .replace(/fill="#36618D"/g, `fill="${dark ? BRAND.blueOnDark : BRAND.blue}"`);
  let out = head + '</g></g></g>' + body;
  if (dark)
    out = out.replace(
      /(<svg[^>]*viewBox="(\S+) (\S+) (\S+) (\S+)"[^>]*>(?:<title>.*?<\/title>)?)/,
      (m, _o, x0, y0, w, hh) => `${m}<rect x="${x0}" y="${y0}" width="${w}" height="${hh}" fill="${BRAND.night}"/>`,
    );
  return out.replace(/\n?$/, '\n');
}

const files = {
  'mark.svg': markSvg(LIGHT),
  'mark-on-dark.svg': markSvg(DARK),
  'logo.svg': lockup('text-logo.svg', false),
  'logo-on-dark.svg': lockup('text-logo.svg', true),
  'logo-wordmark.svg': lockup('text-logo-wordmark.svg', false),
  'logo-wordmark-on-dark.svg': lockup('text-logo-wordmark.svg', true),
};
// Square avatar: the logo's own setting, white ground.
{
  const k = 600 / bw;
  files['avatar.svg'] =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" role="img" aria-label="EvoDev Solutions"><title>EvoDev Solutions</title><rect width="1024" height="1024" fill="#FFFFFF"/>` +
    `<g transform="translate(${(512 - 300).toFixed(1)} ${(512 - (bh * k) / 2).toFixed(1)}) scale(${k.toFixed(5)}) translate(${-bx} ${-by})">${markBody({ ...LIGHT, id: 'ed' })}</g></svg>\n`;
}
for (const [f, s] of Object.entries(files)) writeFileSync(join(DIR, f), s);

{
  const k = 26 / bw;
  const favicon =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#FFFFFF"/>` +
    `<g transform="translate(3 ${(16 - (bh * k) / 2).toFixed(2)}) scale(${k.toFixed(6)}) translate(${-bx} ${-by})">${markBody({ ...LIGHT, id: 'ed' })}</g></svg>\n`;
  writeFileSync(join(ROOT, 'src/public/favicon.svg'), favicon);
}

// The site's inline monogram: fills come from CSS (.logo__e / .logo__d), the gradient id is unique per use.
writeFileSync(
  join(ROOT, 'src/site/logo.generated.ts'),
  `// Generated by scripts/brand.mjs from scripts/brand-src/mark.json. Do not edit.\n` +
    `export const LOGO_VIEWBOX = '${VB}';\n` +
    `export const LOGO_TRANSFORM = '${M.transform}';\n` +
    `export const LOGO_E = ${JSON.stringify(M.ink)};\n` +
    `export const LOGO_D = ${JSON.stringify(M.blue)};\n`,
);

// PNG icons and the wide dark logo.
const avatar = files['avatar.svg'];
for (const [out, size] of [
  [join(DIR, 'avatar.png'), 1024],
  [join(DIR, 'icon-512.png'), 512],
  [join(DIR, 'icon-192.png'), 192],
  [join(ROOT, 'src/public/apple-touch-icon.png'), 180],
]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>html,body{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${avatar}`);
  await page.screenshot({ path: out });
}
for (const [f, out] of [
  ['logo-on-dark.svg', 'logo-on-dark.png'],
  ['logo.svg', 'logo.png'],
]) {
  await page.setViewportSize({ width: 1600, height: 870 });
  await page.setContent(`<style>html,body{margin:0;background:#fff}svg{display:block;width:1600px;height:870px}</style>${files[f]}`);
  await page.screenshot({ path: join(DIR, out) });
}
await browser.close();
console.log(`brand assets written (monogram box ${VB}):`, Object.keys(files).join(', '));
