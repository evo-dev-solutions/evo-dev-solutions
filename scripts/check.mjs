// Sanity checks on the assembled site (run after `npm run build`).
import { existsSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const projects = JSON.parse(readFileSync('projects.json', 'utf8'));
assert.equal(projects.length, 15, 'fifteen projects');
assert.equal(new Set(projects.map((p) => p.slug)).size, 15, 'unique slugs');
for (const p of projects) assert.ok(p.en && p.fr, `${p.slug} has English and French text`);
const html = readFileSync('site/index.html', 'utf8');
assert.ok(!html.includes('{{'), 'template fully rendered');
const headers = readFileSync('site/_headers', 'utf8');
for (const p of projects.filter((p) => p.status === 'live')) {
  assert.ok(existsSync(`site/${p.slug}/index.html`), `${p.slug} is built`);
  assert.ok(headers.includes(`/${p.slug}/*`), `${p.slug} keeps its security headers`);
  assert.ok(!existsSync(`site/${p.slug}/_headers`), `${p.slug} headers merged at the root`);
}
console.log(`site OK: ${projects.filter((p) => p.status === 'live').length} live projects`);
