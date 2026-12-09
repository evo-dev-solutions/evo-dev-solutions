// Brand assets of the official logo (docs/brand-logo.jpg, docs/CHARTE-GRAPHIQUE.md): an italic ED monogram,
// the E in ink and the D in a blue gradient crossed by a swoosh; "EvoDev" in ink, "Solutions" in blue, and the
// slogan between two blue rules.
// Source: scripts/brand-src/logo-trace.json, the whole logo (monogram, name, slogan, rules) traced from
// docs/brand-logo.jpg with potrace (scripts/brand-src/trace.py), so every shape is the one in the supplied image.
// Writes every file of src/public/brand/, /favicon.svg, /apple-touch-icon.png and src/site/logo.generated.ts.
// Usage: node scripts/brand.mjs   (needs Playwright's Chromium)
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';

export const BRAND = {
  // Colours sampled from the supplied logo.
  ink: '#121922',
  tagline: '#272A30',
  blue: '#0C4F91',
  blueBright: '#0A86E8',
  blueMid: '#0762B0',
  blueDeep: '#02386F',
  nameBlue: ['#0B3C70', '#0D5AA4'],
  rule: '#245C96',
  // On dark grounds: the ink becomes near-white and the blues are lifted (charter, dark version).
  inkOnDark: '#F2F5F9',
  blueOnDark: '#6FA3F0',
  nameBlueOnDark: ['#4F8FE0', '#7DB8F7'],
  night: '#10151D',
};
const ROOT = resolve(import.meta.dirname, '..');
const SRC = join(ROOT, 'scripts/brand-src');
const DIR = join(ROOT, 'src/public/brand');
const T = JSON.parse(readFileSync(join(SRC, 'logo-trace.json'), 'utf8'));
const M = T.mark;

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
const GRAD = (id, { top, mid, bottom }) =>
  // Bright at the upper middle of the D, deep navy towards its edges, in the trace's own units (30 per source pixel).
  `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="11500" cy="6300" r="4500" fx="11500" fy="6600"><stop offset="0" stop-color="${top}"/><stop offset=".45" stop-color="${mid}"/><stop offset="1" stop-color="${bottom}"/></radialGradient>`;
const markBody = ({ ink, top, mid, bottom, id }) =>
  `<defs>${GRAD(id, { top, mid, bottom })}</defs>` +
  `<g transform="${M.transform}"><g class="logo__e" fill="${ink}">${M.ink.map((d) => `<path d="${d}"/>`).join('')}</g>` +
  `<g class="logo__d" fill="url(#${id})">${M.blue.map((d) => `<path d="${d}"/>`).join('')}</g></g>`;
const LIGHT = { ink: BRAND.ink, top: BRAND.blueBright, mid: BRAND.blueMid, bottom: BRAND.blueDeep };
const DARK = { ink: BRAND.inkOnDark, top: '#7CC0FA', mid: '#4A97EA', bottom: '#2466BF' };

const markSvg = (c, pad = 0.06) => {
  const p = bh * pad;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${bx - p} ${by - p} ${bw + 2 * p} ${bh + 2 * p}" role="img" aria-label="EvoDev Solutions"><title>EvoDev Solutions</title>${markBody({ ...c, id: 'ed' })}</svg>\n`;
};

/** The whole logo in the source image's own pixel coordinates; `tagline` false gives the name-only lockup. */
function lockup(dark, tagline) {
  const c = dark ? DARK : LIGHT;
  const nb = dark ? BRAND.nameBlueOnDark : BRAND.nameBlue;
  const layer = (r, fillInk, fillBlue) =>
    `<g transform="${T[r].transform}">` +
    (T[r].ink.length ? `<g fill="${fillInk}">${T[r].ink.map((d) => `<path d="${d}"/>`).join('')}</g>` : '') +
    (T[r].blue.length ? `<g fill="${fillBlue}">${T[r].blue.map((d) => `<path d="${d}"/>`).join('')}</g>` : '') +
    `</g>`;
  const [x0, y0, w, h] = tagline ? [90, 130, 910, 420] : [90, 130, 910, 370];
  const defs =
    `<defs>${GRAD('ed', c)}` +
    `<linearGradient id="nm" gradientUnits="userSpaceOnUse" x1="500" y1="0" x2="990" y2="0"><stop offset="0" stop-color="${nb[0]}"/><stop offset="1" stop-color="${nb[1]}"/></linearGradient></defs>`;
  const mark = `<g transform="${M.transform}"><g fill="${c.ink}">${M.ink.map((d) => `<path d="${d}"/>`).join('')}</g><g fill="url(#ed)">${M.blue.map((d) => `<path d="${d}"/>`).join('')}</g></g>`;
  const rules = dark ? BRAND.blueOnDark : BRAND.rule;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${w} ${h}" role="img" aria-label="EvoDev Solutions"><title>EvoDev Solutions</title>` +
    (dark ? `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${BRAND.night}"/>` : '') +
    defs +
    mark +
    layer('name', c.ink, 'url(#nm)') +
    (tagline ? layer('tagline', dark ? BRAND.inkOnDark : BRAND.tagline, rules) : '') +
    `</svg>\n`
  );
}

const files = {
  'mark.svg': markSvg(LIGHT),
  'mark-on-dark.svg': markSvg(DARK),
  'logo.svg': lockup(false, true),
  'logo-on-dark.svg': lockup(true, true),
  'logo-wordmark.svg': lockup(false, false),
  'logo-wordmark-on-dark.svg': lockup(true, false),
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
  `// Generated by scripts/brand.mjs from scripts/brand-src/logo-trace.json. Do not edit.\n` +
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
  await page.setViewportSize({ width: 1600, height: 738 });
  await page.setContent(`<style>html,body{margin:0;background:#fff}svg{display:block;width:1600px;height:738px}</style>${files[f]}`);
  await page.screenshot({ path: join(DIR, out) });
}
await browser.close();
console.log(`brand assets written (monogram box ${VB}):`, Object.keys(files).join(', '));
