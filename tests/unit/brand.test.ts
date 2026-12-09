// The brand charter (docs/CHARTE-GRAPHIQUE.md) in code: logo colours are exact, and every text colour pair of
// both themes meets WCAG AA (4.5:1). Fails if a token change breaks contrast or drifts from the logo.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const css = readFileSync('src/styles/01-tokens.css', 'utf8');

/** Custom properties declared directly in the first block matching `selector`. */
const block = (selector: string) => {
  const start = css.indexOf(selector);
  assert.ok(start >= 0, `${selector} block`);
  const body = css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start));
  return Object.fromEntries([...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]!.trim()]));
};
const dark = block(':root {');
const light = { ...dark, ...block(":root[data-theme='light'] {") };

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};
const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x! + 0.05) / (y! + 0.05);
};

test('logo colours are the exact charter values', () => {
  assert.equal(dark['--brand-navy'], '#0c182e');
  assert.equal(dark['--brand-cyan'], '#04acd1');
  assert.equal(dark['--brand-violet'], '#6e2bd0');
  assert.equal(dark['--brand-primary'], '#04acd1', 'primary buttons are the logo cyan');
  assert.equal(light['--ink'], '#0c182e', 'light theme text is the logo navy');
  assert.equal(light['--signal'], '#6e2bd0', 'light theme accent is the logo violet');
  assert.equal(light['--bg'], '#ffffff', 'light theme background is white');
});

for (const [name, t] of [
  ['dark', dark],
  ['light', light],
] as const) {
  test(`${name} theme: text colours meet WCAG AA on every surface`, () => {
    for (const fg of ['--ink', '--ink-2', '--ink-3', '--signal']) {
      for (const bg of ['--bg', '--bg-2', '--bg-3']) {
        const ratio = contrast(t[fg]!, t[bg]!);
        assert.ok(ratio >= 4.5, `${fg} ${t[fg]} on ${bg} ${t[bg]}: ${ratio.toFixed(2)}:1`);
      }
    }
    assert.ok(contrast(t['--on-signal']!, t['--signal']!) >= 4.5, 'text on signal fills');
    assert.ok(contrast(t['--on-brand']!, t['--brand-primary']!) >= 4.5, 'text on the logo cyan (primary buttons)');
    assert.ok(contrast(t['--on-brand']!, t['--brand-primary-hover']!) >= 4.5, 'text on hovered primary buttons');
  });
}
