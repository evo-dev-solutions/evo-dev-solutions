// Brand assets of the 2026-12-09 logo (docs/CHARTE-GRAPHIQUE.md): a cyan E and a violet D arc, on navy.
// Rewrites every SVG in src/public/brand/ plus /favicon.svg, then renders the PNG icons with Playwright's Chromium.
// The outlined letter shapes are kept from the previous files; only colours and backgrounds change.
// Usage: node scripts/brand.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';

export const BRAND = { cyan: '#04ACD1', violet: '#6E2BD0', navy: '#0C182E', white: '#FFFFFF' };
const ROOT = resolve(import.meta.dirname, '..');
const DIR = join(ROOT, 'src/public/brand');
const E = 'M0 0H201V50H60V121H200V171H60V253H201V304H0Z';
const D = 'M225 0H286A152 152 0 0 1 286 304H225V253H286A101 101 0 0 0 286 51H225Z';
const mark = `<path fill="${BRAND.cyan}" d="${E}"/><path fill="${BRAND.violet}" d="${D}"/>`;

/** Recolours a lockup: the mark keeps cyan/violet, every text path takes one colour, the old slogan rules are dropped. */
function lockup(file, text) {
  let s = readFileSync(join(DIR, file), 'utf8');
  s = s.replace(/<g transform="([^"]+)">.*?<\/g>/s, (_m, t) => `<g transform="${t}">${mark}</g>`);
  s = s.replace(/<path fill="#[0-9A-Fa-f]{6}" d="M276 737h90v3\.5h-90zM1176 737h90v3\.5h-90z"\/>/, '');
  const [head, tail] = s.split('</g>');
  return head + '</g>' + tail.replace(/fill="#[0-9A-Fa-f]{6}"/g, `fill="${text}"`);
}

const files = {
  'logo.svg': lockup('logo.svg', BRAND.navy),
  'logo-wordmark.svg': lockup('logo-wordmark.svg', BRAND.navy),
  'logo-on-dark.svg': lockup('logo-on-dark.svg', BRAND.white),
  'logo-wordmark-on-dark.svg': lockup('logo-wordmark-on-dark.svg', BRAND.white),
  'mark.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -20 478 344" role="img" aria-label="EvoDev Solutions"><title>EvoDev Solutions</title>${mark}</svg>`,
  'mark-on-dark.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -20 478 344" role="img" aria-label="EvoDev Solutions"><title>EvoDev Solutions</title>${mark}</svg>`,
  // Square avatar: the official setting, navy ground.
  'avatar.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" role="img" aria-label="EvoDev Solutions"><title>EvoDev Solutions</title><rect width="1024" height="1024" fill="${BRAND.navy}"/><g transform="translate(512 512) scale(1.55) translate(-219 -152)">${mark}</g></svg>`,
};
// The dark lockups carry their navy ground so they read anywhere (README, social previews).
for (const f of ['logo-on-dark.svg', 'logo-wordmark-on-dark.svg']) {
  files[f] = files[f].replace(
    /(<svg[^>]*viewBox="(\S+) (\S+) (\S+) (\S+)"[^>]*>(?:<title>.*?<\/title>)?)/,
    (m, _o, x, y, w, h) => `${m}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${BRAND.navy}"/>`,
  );
}
for (const [f, s] of Object.entries(files)) writeFileSync(join(DIR, f), s.replace(/\n?$/, '\n'));

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="${BRAND.navy}"/><g transform="translate(4 7.7) scale(0.0548)">${mark}</g></svg>\n`;
writeFileSync(join(ROOT, 'src/public/favicon.svg'), favicon);

// PNG icons.
const browser = await chromium.launch();
const page = await browser.newPage();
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
// Wide logo for documents and the GitHub organisation (README banner).
await page.setViewportSize({ width: 1600, height: 870 });
await page.setContent(`<style>html,body{margin:0}svg{display:block;width:1600px;height:870px}</style>${files['logo-on-dark.svg']}`);
await page.screenshot({ path: join(DIR, 'logo-on-dark.png') });
await browser.close();
console.log('brand assets written:', Object.keys(files).join(', '), '+ favicon.svg and PNG icons');
