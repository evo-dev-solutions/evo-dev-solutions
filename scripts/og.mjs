// Renders the Open Graph images (1200×630 JPEG) into src/public/og/: one for the site, one per live product.
// Drawn from the site's own fonts and capability illustrations, so previews match the pages.
// Usage: npm run build:portal && node scripts/og.mjs   (needs Playwright's Chromium)
import { mkdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = join(ROOT, 'src/public/og');
mkdirSync(OUT, { recursive: true });

const font = (f) => `data:font/woff2;base64,${readFileSync(join(ROOT, 'src/public/fonts', f)).toString('base64')}`;
const art = (id) => `data:image/svg+xml;base64,${readFileSync(join(ROOT, 'dist/art', `hero-${id}.svg`)).toString('base64')}`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const projects = JSON.parse(readFileSync(join(ROOT, 'projects.json'), 'utf8')).filter((p) => p.status === 'live');

const card = ({ kicker, title, text, glyph }) => `<!doctype html><html><head><style>
@font-face{font-family:H;src:url(${font('hanken-grotesk-latin.woff2')});font-weight:100 900}
@font-face{font-family:S;src:url(${font('instrument-serif-latin-italic.woff2')});font-style:italic}
@font-face{font-family:M;src:url(${font('jetbrains-mono-latin.woff2')})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#0b0c0d;color:#efece4;font-family:H;position:relative;overflow:hidden}
.grid{position:absolute;inset:0;background-image:linear-gradient(#1b1d1f 1px,transparent 1px),linear-gradient(90deg,#1b1d1f 1px,transparent 1px);background-size:40px 40px;opacity:.7}
.glyph{position:absolute;right:-30px;top:110px;width:600px;opacity:.95;border-radius:18px}
.fade{position:absolute;inset:0;background:linear-gradient(90deg,#0b0c0d 38%,transparent 80%)}
.in{position:absolute;inset:64px 72px;display:flex;flex-direction:column}
.brand{display:flex;gap:14px;align-items:center;font-size:26px;font-weight:600}
.brand svg{width:34px}
.k{margin-top:auto;font-family:M;font-size:19px;letter-spacing:.12em;text-transform:uppercase;color:#7de8cf}
h1{margin-top:18px;font-size:76px;line-height:1.02;font-weight:640;letter-spacing:-.03em;max-width:780px}
h1 em{font-family:S;font-weight:400;color:#7de8cf}
p{margin-top:22px;font-size:26px;line-height:1.35;color:#b9b6ae;max-width:700px}
</style></head><body><div class="grid"></div><img class="glyph" src="${glyph}"><div class="fade"></div>
<div class="in"><div class="brand"><svg viewBox="0 0 24 24" fill="none" stroke="#7de8cf" stroke-width="2"><path d="M3 21 12 3l9 18M7 14h10"/></svg>Evo Dev Solutions</div>
<div class="k">${esc(kicker)}</div><h1>${title}</h1>${text ? `<p>${esc(text)}</p>` : ''}</div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const shoot = async (name, opts) => {
  await page.setContent(card(opts), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(OUT, `${name}.jpg`), type: 'jpeg', quality: 86 });
};

await shoot('default', {
  kicker: 'Software studio · web · mobile · desktop · AI',
  title: 'Engineering the <em>extraordinary</em>.',
  text: 'Web platforms, iOS and Android apps, desktop software, AI agents and systems tools.',
  glyph: art('web'),
});
const glyphs = ['design', 'systems', 'cloud', 'ai', 'automation', 'web', 'desktop', 'mobile'];
for (const [i, p] of projects.entries())
  await shoot(p.slug, { kicker: 'Open source · live product', title: esc(p.name ?? p.slug), text: p.en, glyph: art(glyphs[i % glyphs.length]) });

await browser.close();
console.log(`og: ${projects.length + 1} images in src/public/og/`);
