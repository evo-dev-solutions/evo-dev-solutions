// Captures real screenshots of every live demo, past its onboarding, for the portfolio.
// Requires the assembled site served locally:  npm run build && npm run serve   (then)  npm run shots [slug...]
// Writes src/public/shots/<slug>-desktop.webp (1280x800 + 640 wide) and <slug>-mobile.webp (390x844 @2x).
// Every capture must be reviewed visually before it is committed (see CONTRIBUTING notes in README).
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = join(ROOT, 'src/public/shots');
const TMP = join(ROOT, '.shots-tmp');
const BASE = process.env.SHOTS_BASE ?? 'http://127.0.0.1:8765';
const projects = JSON.parse(readFileSync(join(ROOT, 'projects.json'), 'utf8'));
const only = process.argv.slice(2);

// What a visitor would do in the first seconds: dismiss the onboarding, then start the system.
const script = {
  agentoffice: { clicks: ['Start the day', 'Run'], wait: 7000 },
  algoverse: { clicks: ['Start', 'Play'], wait: 4500 },
  codecity: { clicks: [], wait: 4000, until: 'text=/Building/', gone: true },
  'computer-inside': { clicks: ['Got it', 'Run', 'Step', 'Step', 'Step'], wait: 2500 },
  // DevDNA reads a GitHub account: show this organization, never a third party's profile.
  devdna: { fill: ['input', 'evo-dev-solutions'], clicks: ['Sequence'], wait: 6000 },
  'earth-timeline': { clicks: ['Start exploring', 'Play'], wait: 5000 },
  'git-universe': { clicks: ['Start', 'Commit', 'Commit', 'Commit'], wait: 1500 },
  netvision: { clicks: ['Show me', 'Load page', 'Play'], wait: 6000 },
  'physics-universe': { clicks: ['Start the lab', 'Play'], wait: 2600 },
  'sql-xray': { clicks: ['Start', 'Run'], wait: 2500 },
  systemlab: { clicks: ['Got it', 'Run'], wait: 7000 },
  trafficlab: { clicks: ['Start', 'Play'], wait: 7000 },
  'web-xray': { clicks: ['Start', 'Analyse'], wait: 2000 },
};

const run = async (page, slug) => {
  const s = script[slug] ?? { clicks: [], wait: 3000 };
  await page.goto(`${BASE}/${slug}/`, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {});
  await page.waitForTimeout(1200);
  if (s.fill) {
    const input = page.locator(s.fill[0]).first();
    if (await input.count()) await input.fill(s.fill[1]).catch(() => {});
  }
  for (const name of s.clicks) {
    const b = page.getByRole('button', { name, exact: true }).first();
    if ((await b.count()) && (await b.isVisible().catch(() => false))) {
      await b.click({ timeout: 3000 }).catch(() => {});
      await page.waitForTimeout(450);
    }
  }
  if (s.until) await page.waitForSelector(s.until, { state: s.gone ? 'detached' : 'visible', timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(s.wait);
  // Clicking controls can scroll the page: show the first screen, as a visitor sees it.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
};

mkdirSync(OUT, { recursive: true });
rmSync(TMP, { recursive: true, force: true });
mkdirSync(TMP, { recursive: true });
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
for (const p of projects.filter((p) => p.status === 'live' && (!only.length || only.includes(p.slug)))) {
  for (const [kind, viewport, scale] of [
    ['desktop', { width: 1280, height: 800 }, 1],
    ['mobile', { width: 390, height: 844 }, 2],
  ]) {
    const ctx = await browser.newContext({
      viewport,
      deviceScaleFactor: scale,
      colorScheme: 'dark',
      isMobile: kind === 'mobile',
      hasTouch: kind === 'mobile',
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await run(page, p.slug);
    const png = join(TMP, `${p.slug}-${kind}.png`);
    const ok = await page
      .screenshot({ path: png, timeout: 120000 })
      .then(() => true)
      .catch((e) => (console.error(`${p.slug} ${kind}: screenshot failed (${e.message.split('\n')[0]})`), false));
    await ctx.close();
    if (!ok) continue;
    const base = join(OUT, `${p.slug}-${kind}`);
    if (kind === 'desktop') {
      execFileSync('convert', [png, '-quality', '80', `${base}.webp`]);
      execFileSync('convert', [png, '-resize', '640x', '-quality', '78', `${base}-640.webp`]);
    } else {
      execFileSync('convert', [png, '-quality', '74', `${base}.webp`]);
    }
    console.log(`${p.slug} ${kind}${errors.length ? ' (page errors: ' + errors.join(' | ').slice(0, 160) + ')' : ''}`);
  }
}
await browser.close();
console.log(`raw PNGs kept in ${TMP} for review`);
