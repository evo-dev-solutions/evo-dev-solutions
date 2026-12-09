// End-to-end checks in a real browser against the built site (dist/, served with pretty URLs and 404.html, as GitHub Pages does).
// Run after `npm run build:portal`: npm run test:e2e
import assert from 'node:assert/strict';
import { spawn, type ChildProcess } from 'node:child_process';
import { after, before, test } from 'node:test';
import { chromium, type Browser, type Page } from 'playwright';
import { LOCALES } from '../../src/content/types';

const PORT = 8790 + Math.floor(Math.random() * 100);
const BASE = `http://127.0.0.1:${PORT}`;
let server: ChildProcess;
let browser: Browser;

before(async () => {
  server = spawn(process.execPath, ['scripts/serve.mjs', 'dist', String(PORT)], { stdio: 'ignore' });
  for (let i = 0; i < 50; i++) {
    try {
      if ((await fetch(BASE)).ok) break;
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
});

after(async () => {
  await browser?.close();
  server?.kill();
});

/** Opens a page and collects console errors and uncaught exceptions. */
const open = async (path: string, opts: { width?: number; scheme?: 'light' | 'dark' } = {}) => {
  const page = await browser.newPage({ viewport: { width: opts.width ?? 1280, height: 860 }, colorScheme: opts.scheme ?? 'dark' });
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + path, { waitUntil: 'networkidle' });
  return { page, errors };
};

const visibleCount = (page: Page, sel: string) =>
  page.locator(sel).evaluateAll((els) => els.filter((e) => (e as HTMLElement).offsetParent !== null).length);

test('every language home page renders without errors, with the right lang and direction', async () => {
  for (const l of LOCALES) {
    const { page, errors } = await open(l === 'en' ? '/' : `/${l}/`);
    const { lang, dir, h1 } = await page.evaluate(() => ({
      lang: document.documentElement.lang,
      dir: document.documentElement.dir,
      h1: document.querySelectorAll('h1').length,
    }));
    assert.equal(h1, 1, `${l}: one h1`);
    assert.equal(dir, l === 'ar' ? 'rtl' : 'ltr', `${l}: direction`);
    assert.ok(lang.length >= 2, `${l}: lang attribute`);
    assert.deepEqual(errors, [], `${l}: console errors`);
    await page.close();
  }
});

test('theme toggle switches and persists', async () => {
  const { page } = await open('/', { scheme: 'dark' });
  await page.click('[data-theme-toggle]');
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'light');
  await page.reload({ waitUntil: 'networkidle' });
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'light');
  await page.close();
});

test('work index: filters and show all', async () => {
  const { page } = await open('/');
  const total = await page.locator('[data-cards] .card').count();
  assert.ok(total > 40, `${total} cards`);
  const initial = await visibleCount(page, '[data-cards] .card');
  assert.ok(initial < total, 'collapsed at first');
  await page.click('[data-more-btn]');
  assert.equal(await visibleCount(page, '[data-cards] .card'), total);
  await page.click('[data-filter="mobile"]');
  const mobile = await page.locator('[data-cards] .card[data-kind="mobile"]').count();
  assert.equal(await visibleCount(page, '[data-cards] .card'), mobile);
  assert.equal(await page.getAttribute('[data-filter="mobile"]', 'aria-pressed'), 'true');
  // Back to everything: the whole index stays open once a filter has been used.
  await page.click('[data-filter="all"]');
  assert.equal(await visibleCount(page, '[data-cards] .card'), total);
  await page.close();
});

test('capability explorer: tabs, keyboard and illustration', async () => {
  const { page } = await open('/');
  await page.click('#tab-desktop');
  assert.equal(await page.getAttribute('#tab-desktop', 'aria-selected'), 'true');
  assert.equal(await page.getAttribute('#tab-web', 'aria-selected'), 'false');
  assert.equal(await page.locator('[data-art="desktop"]').getAttribute('data-inactive'), null);
  await page.keyboard.press('ArrowDown');
  assert.equal(await page.evaluate(() => document.activeElement?.id), 'tab-ai');
  await page.close();
});

test('lab: an experiment starts on demand', async () => {
  const { page, errors } = await open('/');
  const exp = page.locator('[data-experiment]').first();
  await exp.scrollIntoViewIfNeeded();
  await exp.locator('[data-run]').click();
  await page.waitForTimeout(800);
  assert.equal(await exp.locator('[data-toggle]').isVisible(), true, 'controls shown once running');
  assert.deepEqual(errors, []);
  await page.close();
});

test('inquiry: validation blocks empty steps and moves forward when filled', async () => {
  const { page } = await open('/');
  await page.locator('#contact').scrollIntoViewIfNeeded();
  const next = page.locator('[data-next]');
  await next.click();
  await assert.doesNotReject(page.locator('#err-0').filter({ hasText: /\S/ }).waitFor({ timeout: 2000 }));
  await page.locator('[data-form-step="0"] input[type="checkbox"]').first().check({ force: true });
  await next.click();
  await page.locator('[data-form-step="1"]').waitFor({ state: 'visible' });
  await page.fill('[data-form-step="1"] textarea[name="goals"]', 'A client portal so orders are processed the same day.');
  await page.locator('[data-form-step="1"] input[name="platforms[]"]').first().check({ force: true });
  await next.click();
  await page.locator('[data-form-step="2"]').waitFor({ state: 'visible' });
  await page.close();
});

test('no horizontal overflow on a small phone, in any language', async () => {
  for (const path of LOCALES.map((l) => (l === 'en' ? '/' : `/${l}/`))) {
    const { page } = await open(path, { width: 375 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert.ok(overflow <= 1, `${path}: ${overflow}px horizontal overflow`);
    // Right-to-left pages overflow to the left, which scrollWidth doesn't show: look for clipped text instead.
    const clipped = await page.evaluate(() => {
      const w = document.documentElement.clientWidth;
      const out: string[] = [];
      for (const el of document.querySelectorAll('main a, main h1, main h2, main h3, main p, footer a, footer p')) {
        if (el.closest('[aria-hidden="true"], .sr-only, .skip, [hidden]')) continue;
        // Inside a scroller or a clipping box, off-screen items are intended.
        let p = el.parentElement;
        while (p && p !== document.body && !/(auto|scroll|hidden|clip)/.test(getComputedStyle(p).overflowX)) p = p.parentElement;
        if (p && p !== document.body) continue;
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && (r.left < -1 || r.right > w + 1)) out.push((el.textContent ?? '').trim().slice(0, 30));
      }
      return out;
    });
    assert.deepEqual(clipped, [], `${path}: text clipped at the viewport edge`);
    await page.close();
  }
});

test('language menu links to the same page in another language', async () => {
  const { page } = await open('/work/codecity/');
  const href = await page.locator('link[rel="alternate"][hreflang="ja"]').getAttribute('href');
  assert.match(href ?? '', /\/ja\/work\/codecity\/$/);
  const res = await page.goto(BASE + '/ja/work/codecity/');
  assert.equal(res?.status(), 200);
  await page.close();
});

test('unknown pages return the 404 page', async () => {
  const res = await fetch(`${BASE}/nope/`);
  assert.equal(res.status, 404);
});
