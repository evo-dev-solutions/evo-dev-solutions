import assert from 'node:assert/strict';
import { test } from 'node:test';
import { emphasis, escape, fill, html, plain, raw } from '../../src/site/html';
import { fileFor, homePath, servicePath, translatePath, workPath } from '../../src/site/urls';
import { catalog, portfolioTotals, WORK, WORK_KINDS } from '../../src/content/portfolio';
import { SERVICES, resolveProof } from '../../src/content/services';

test('escaping', () => {
  assert.equal(escape('<a href="x">&\'</a>'), '&lt;a href=&quot;x&quot;&gt;&amp;&#39;&lt;/a&gt;');
  assert.equal(String(html`<p>${'<b>'}</p>`), '<p>&lt;b&gt;</p>');
  assert.equal(String(html`<p>${raw('<b>')}</p>`), '<p><b></p>');
  assert.equal(String(emphasis('Hello *world* <x>')), 'Hello <em>world</em> &lt;x&gt;');
  assert.equal(plain('One *two*'), 'One two');
  assert.equal(fill('{n} of {total}', { n: 2, total: 5 }), '2 of 5');
});

test('URLs', () => {
  assert.equal(homePath('en'), '/');
  assert.equal(homePath('es-419'), '/es-419/');
  assert.equal(workPath('fr', 'codecity'), '/fr/work/codecity/');
  assert.equal(servicePath('ar', 'web'), '/ar/services/web/');
  assert.equal(translatePath('/fr/work/codecity/', 'fr', 'en'), '/work/codecity/');
  assert.equal(translatePath('/work/codecity/', 'en', 'ja'), '/ja/work/codecity/');
  assert.equal(translatePath('/de/', 'de', 'no'), '/no/');
  assert.equal(fileFor('/zh/thanks/'), 'zh/thanks/index.html');
});

test('portfolio totals are computed, not typed', () => {
  const apps = WORK.filter((w) => w.kind === 'mobile');
  assert.equal(portfolioTotals.apps, apps.length);
  assert.equal(
    portfolioTotals.stars,
    catalog.repos.reduce((n, r) => n + r.stars, 0),
  );
  assert.ok(portfolioTotals.installs >= 0 && Number.isInteger(portfolioTotals.installs));
  assert.ok(portfolioTotals.platforms >= 6);
});

test('portfolio items are unique, typed and linked', () => {
  const ids = WORK.map((w) => w.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const w of WORK) {
    assert.ok(WORK_KINDS.includes(w.kind), w.id);
    assert.ok(w.links.length > 0, `${w.id} has no link`);
    for (const l of w.links) assert.match(l.url, /^https:\/\//);
    assert.ok(w.platforms.length > 0, `${w.id} has no platform`);
  }
});

test('every service proof resolves', () => {
  for (const s of SERVICES)
    for (const id of s.proof) {
      const p = resolveProof(id, (slug) => `/work/${slug}/`);
      assert.ok(p.name && p.href, `${s.id}: ${id}`);
    }
});
