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

// The supplied logo itself (monogram on its white plate), never a redrawn version.
const MARK = `<img alt="" src="data:image/png;base64,${readFileSync(join(ROOT, 'src/public/brand/mark-on-dark.png')).toString('base64')}">`;

// Brand charter (docs/CHARTE-GRAPHIQUE.md), dark version: ink ground #10151D, white E and name, blue D and Solutions, Montserrat.
const card = ({ kicker, title, text, glyph }) => `<!doctype html><html><head><style>
@font-face{font-family:M;src:url(${font('montserrat-latin-wght-normal.woff2')});font-weight:100 900}
@font-face{font-family:J;src:url(${font('jetbrains-mono-latin.woff2')})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:radial-gradient(60% 80% at 85% 30%,rgba(52,116,208,.35),transparent),radial-gradient(50% 70% at 65% 80%,rgba(14,42,87,.6),transparent),#10151D;color:#F2F5F9;font-family:M;position:relative;overflow:hidden}
.band{position:absolute;inset:auto 0 0 0;height:10px;background:linear-gradient(90deg,#3474D0,#1F4E91,#0E2A57)}
.panel{position:absolute;right:56px;top:150px;width:470px;height:310px;border-radius:14px;overflow:hidden;background:#10151D;border:1px solid rgba(255,255,255,.14);box-shadow:0 30px 80px -20px rgba(52,116,208,.45)}
.panel img{width:100%;height:100%;object-fit:cover}
.in{position:absolute;inset:60px 600px 70px 72px;display:flex;flex-direction:column}
.brand{display:flex;gap:16px;align-items:center;font-size:30px;font-weight:700;letter-spacing:-.015em;white-space:nowrap}
.brand img{height:64px;width:auto;border-radius:8px}
.brand b{color:#6FA3F0;font-weight:700}
.k{margin-top:auto;font-family:J;font-size:17px;letter-spacing:.12em;text-transform:uppercase;color:#6FA3F0}
h1{margin-top:16px;font-size:60px;line-height:1.04;font-weight:700;letter-spacing:-.03em}
h1 em{font-style:normal;background:linear-gradient(100deg,#9CC2F7,#6FA3F0,#3474D0);-webkit-background-clip:text;color:transparent}
p{margin-top:18px;font-size:23px;line-height:1.4;color:#C5D0E0}
</style></head><body><div class="panel"><img src="${glyph}"></div><div class="band"></div>
<div class="in"><div class="brand">${MARK}<span>EvoDev <b>Solutions</b></span></div>
<div class="k">${esc(kicker)}</div><h1>${title}</h1>${text ? `<p>${esc(text)}</p>` : ''}</div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const shoot = async (name, opts) => {
  await page.setContent(card(opts), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(OUT, `${name}.jpg`), type: 'jpeg', quality: 86 });
};

await shoot('default', {
  kicker: 'Web · mobile · desktop · AI',
  title: 'The future, to your <em>advantage</em>.',
  text: 'Web platforms, iOS and Android apps, desktop software and AI agents.',
  glyph: art('web'),
});
const glyphs = ['design', 'systems', 'cloud', 'ai', 'automation', 'web', 'desktop', 'mobile'];
for (const [i, p] of projects.entries())
  await shoot(p.slug, { kicker: 'Open source · live product', title: esc(p.name ?? p.slug), text: p.en, glyph: art(glyphs[i % glyphs.length]) });

await browser.close();
console.log(`og: ${projects.length + 1} images in src/public/og/`);
