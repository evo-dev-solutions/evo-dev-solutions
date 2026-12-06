// Every language is a real translation: complete, with the placeholders intact and nothing left in English.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { data, locales, summaryOf } from '../../src/content/i18n/index';
import { WORK, FEATURED_WORK } from '../../src/content/portfolio';
import { records } from '../../src/content/projects';
import type { Locale } from '../../src/content/types';

const en = data('en');

/** All string leaves of an object, keyed by their path. */
const leaves = (v: unknown, path = ''): [string, string][] => {
  if (typeof v === 'string') return [[path, v]];
  if (Array.isArray(v)) return v.flatMap((x, i) => leaves(x, `${path}[${i}]`));
  if (v && typeof v === 'object') return Object.entries(v).flatMap(([k, x]) => leaves(x, path ? `${path}.${k}` : k));
  return [];
};
const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

test('twelve languages, English first', () => {
  assert.equal(locales.length, 12);
  assert.equal(locales[0], 'en');
});

for (const l of locales.filter((x): x is Exclude<Locale, 'en'> => x !== 'en')) {
  const d = data(l);

  test(`${l}: same keys as English, placeholders preserved`, () => {
    const mine = new Map(leaves(d.dict));
    for (const [path, value] of leaves(en.dict)) {
      assert.ok(mine.has(path), `${l} is missing ${path}`);
      assert.deepEqual(placeholders(mine.get(path)!), placeholders(value), `${l} ${path} placeholders`);
    }
  });

  test(`${l}: translated, not a copy of English`, () => {
    // Brand names and platform names may stay identical; sentences may not.
    assert.notEqual(d.dict.hero.title, en.dict.hero.title);
    assert.notEqual(d.dict.services.intro, en.dict.services.intro);
    const sentences = leaves(en.dict).filter(([, v]) => v.split(' ').length > 6);
    const mine = new Map(leaves(d.dict));
    const same = sentences.filter(([p, v]) => mine.get(p) === v).map(([p]) => p);
    assert.deepEqual(same, [], `${l} still has English sentences`);
  });

  test(`${l}: writing direction`, () => {
    assert.equal(d.dict.dir, l === 'ar' ? 'rtl' : 'ltr');
  });

  test(`${l}: every portfolio item and featured line`, () => {
    for (const w of WORK) assert.ok(d.dict.work.items[w.id]?.trim(), `${l} work.items.${w.id}`);
    for (const id of FEATURED_WORK) assert.ok(d.dict.work.featured[id]?.trim(), `${l} work.featured.${id}`);
  });

  test(`${l}: every project has its copy and a summary`, () => {
    for (const r of records) {
      assert.ok(summaryOf(l, r.slug).trim(), `${l} summary for ${r.slug}`);
      if (r.status === 'live') {
        const p = d.projects[r.slug];
        assert.ok(p, `${l} project copy for ${r.slug}`);
        assert.ok(p.problem && p.approach && p.features.length && p.challenges.length && p.architecture.length);
        assert.notEqual(p.problem, en.projects[r.slug]!.problem, `${l} ${r.slug} problem is English`);
      }
    }
  });
}

test('language tags are valid BCP 47 and unique', () => {
  const tags = locales.map((l) => data(l).dict.tag);
  assert.equal(new Set(tags).size, tags.length);
  for (const t of tags) assert.doesNotThrow(() => new Intl.Locale(t), t);
  assert.equal(data('pt').dict.tag, 'pt-BR');
  assert.equal(data('no').dict.tag, 'nb');
  assert.equal(data('zh').dict.tag, 'zh-Hans');
});
