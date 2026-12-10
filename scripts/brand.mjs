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
// Name and slogan: Montserrat outlines fitted to the image (scripts/brand-src/text.py), in the image's pixel coordinates.
const TXT = JSON.parse(readFileSync(join(SRC, 'logo-text.json'), 'utf8'));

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
  // Bright at the upper middle of the D, deep navy towards its edges, in the trace's own units (40 per source pixel).
  `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="16200" cy="7800" r="6500" fx="16200" fy="8000"><stop offset="0" stop-color="${top}"/><stop offset=".45" stop-color="${mid}"/><stop offset="1" stop-color="${bottom}"/></radialGradient>`;
const SWOOSH = (id, c) =>
  // From the tail (dark navy) to the tip (brighter blue), in the trace's units.
  `<linearGradient id="${id}-s" gradientUnits="userSpaceOnUse" x1="6200" y1="1000" x2="17400" y2="7000"><stop offset="0" stop-color="${c.sTail}"/><stop offset=".55" stop-color="${c.sMid}"/><stop offset="1" stop-color="${c.sTip}"/></linearGradient>`;
const swooshPaths = (id) => M.swoosh.map((d) => `<path fill="url(#${id}-s)" d="${d}"/>`).join('');
const markBody = ({ ink, top, mid, bottom, id, ...c }) =>
  `<defs>${GRAD(id, { top, mid, bottom })}${SWOOSH(id, c)}</defs>` +
  `<g transform="${M.transform}"><g class="logo__e" fill="${ink}">${M.ink.map((d) => `<path d="${d}"/>`).join('')}</g>` +
  `<g class="logo__d" fill="url(#${id})">${M.blue.map((d) => `<path d="${d}"/>`).join('')}</g>${swooshPaths(id)}</g>`;
const LIGHT = {
  ink: BRAND.ink,
  top: BRAND.blueBright,
  mid: BRAND.blueMid,
  bottom: BRAND.blueDeep,
  sTail: '#0B2342',
  sMid: '#033060',
  sTip: '#0A58A6',
};
const DARK = { ink: BRAND.inkOnDark, top: '#7CC0FA', mid: '#4A97EA', bottom: '#2466BF', sTail: '#2A5A9C', sMid: '#3E7DD0', sTip: '#7CC0FA' };

/** The official badge: rounded blue square, white italic ED, soft reflection (docs: client's choice of 2026-12-10). Own 240x240 box. */
const BADGE_DEFS = (id, dark) =>
  `<linearGradient id="${id}-b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0A86E8"/><stop offset=".5" stop-color="#0762B0"/><stop offset="1" stop-color="#02386F"/></linearGradient>` +
  `<linearGradient id="${id}-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>`;
const badgeBody = (id) =>
  `<rect width="240" height="240" rx="56" fill="url(#${id}-b)"/>` +
  `<g transform="translate(62 70) scale(.34) skewX(-11)" fill="#fff"><rect width="46" height="216"/><rect width="140" height="46"/><rect y="85" width="112" height="46"/><rect y="170" width="140" height="46"/>` +
  `<path fill-rule="evenodd" d="M185 0H260C340 0 400 48 400 108C400 168 340 216 260 216H185Z M231 46V170H255C305 170 352 144 352 108C352 72 305 46 255 46Z"/></g>` +
  `<path transform="translate(0 30)" d="M30 190C90 130 160 100 236 92C170 122 110 160 62 206Z" fill="#fff" opacity=".3"/>` +
  `<rect width="240" height="120" rx="56" fill="url(#${id}-g)"/>`;
const badgeMark = (id, vb = '0 0 240 240', bg = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="EvoDev Solutions"><title>EvoDev Solutions</title>${bg}<defs>${BADGE_DEFS(id)}</defs>${badgeBody(id)}</svg>\n`;

const markSvg = (c, pad = 0.06) => {
  const p = bh * pad;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${bx - p} ${by - p} ${bw + 2 * p} ${bh + 2 * p}" role="img" aria-label="EvoDev Solutions"><title>EvoDev Solutions</title>${markBody({ ...c, id: 'ed' })}</svg>\n`;
};

/** The whole logo in the source image's own pixel coordinates; `tagline` false gives the name-only lockup. */
function lockup(dark, tagline) {
  const c = dark ? DARK : LIGHT;
  const nb = dark ? BRAND.nameBlueOnDark : BRAND.nameBlue;
  const [x0, y0, w, h] = tagline ? [90, 130, 910, 420] : [90, 130, 910, 370];
  const defs =
    `<defs>${BADGE_DEFS('ed')}` +
    `<linearGradient id="nm" gradientUnits="userSpaceOnUse" x1="528" y1="0" x2="979" y2="0"><stop offset="0" stop-color="${nb[0]}"/><stop offset="1" stop-color="${nb[1]}"/></linearGradient></defs>`;
  const mark = `<g transform="translate(427 146) scale(.9833)">${badgeBody('ed')}</g>`;
  const rules = dark ? BRAND.blueOnDark : BRAND.rule;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${w} ${h}" role="img" aria-label="EvoDev Solutions"><title>EvoDev Solutions</title>` +
    (dark ? `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${BRAND.night}"/>` : '') +
    defs +
    mark +
    `<path fill="${c.ink}" d="${TXT.evo}"/><path fill="url(#nm)" d="${TXT.sol}"/>` +
    (tagline
      ? `<path fill="${dark ? BRAND.inkOnDark : BRAND.tagline}" d="${TXT.tag}"/>` +
        `<rect x="104" y="518" width="95" height="3.2" rx="1.6" fill="${rules}"/><rect x="880" y="518" width="99" height="3.2" rx="1.6" fill="${rules}"/>`
      : '') +
    `</svg>\n`
  );
}

const files = {
  'mark.svg': badgeMark('ed'),
  'mark-on-dark.svg': badgeMark('ed'),
  'logo.svg': lockup(false, true),
  'logo-on-dark.svg': lockup(true, true),
  'logo-wordmark.svg': lockup(false, false),
  'logo-wordmark-on-dark.svg': lockup(true, false),
};
// Square avatar: the badge centred on a white ground.
files['avatar.svg'] =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" role="img" aria-label="EvoDev Solutions"><title>EvoDev Solutions</title><rect width="1024" height="1024" fill="#FFFFFF"/>` +
  `<defs>${BADGE_DEFS('ed')}</defs><g transform="translate(112 112) scale(3.3333)">${badgeBody('ed')}</g></svg>\n`;
// White plates (the site shows the logo on white in both themes, as supplied): same artwork, padded, on white.
const plate = (svg, vb) => {
  const [px, py, pw, ph] = vb.split(' ');
  return svg
    .replace(/viewBox="[^"]+"/, `viewBox="${vb}"`)
    .replace('</title>', `</title><rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="#FFFFFF"/>`);
};
const PLATE_LOGO = '63 110 956 466';
const PLATE_MARK = '278 122 496 276';
files['logo-plate.svg'] = plate(lockup(false, true), PLATE_LOGO);
files['mark-plate.svg'] = badgeMark('ed', '-14 -14 268 268', '<rect x="-14" y="-14" width="268" height="268" fill="#FFFFFF"/>');
for (const [f, s] of Object.entries(files)) writeFileSync(join(DIR, f), s);

{
  const favicon = badgeMark('ed');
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
for (const [f, out, w, h] of [
  ['logo-plate.svg', 'logo-plate.png', 1912, 932],
  ['mark-plate.svg', 'mark-plate.png', 800, 800],
  ['logo.svg', 'logo.png', 1600, 738],
]) {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(`<style>html,body{margin:0;background:#fff}svg{display:block;width:${w}px;height:${h}px}</style>${files[f]}`);
  await page.screenshot({ path: join(DIR, out) });
}
await browser.close();
console.log(`brand assets written (monogram box ${VB}):`, Object.keys(files).join(', '));
