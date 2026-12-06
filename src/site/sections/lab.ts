import { LAB_IDS, type LabId } from '../../content/types';
import type { Ctx } from '../context';
import { emphasis, html, raw } from '../html';
import { icons } from '../icons';
import { homePath } from '../urls';

// Still drawings shown before an experiment is started: deterministic SVG computed at build time,
// so the tile already says what it does without loading any code.
const rand = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const svg = (body: string) => `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" focusable="false">${body}</svg>`;
const f = (n: number) => n.toFixed(1);

const flow = () => {
  const r = rand(7);
  const paths: string[] = [];
  for (let k = 0; k < 46; k++) {
    let x = r() * 400;
    let y = r() * 250;
    let d = `M${f(x)} ${f(y)}`;
    for (let s = 0; s < 26; s++) {
      const a = Math.sin(x * 0.012) * 1.6 + Math.cos(y * 0.017) * 1.3;
      x += Math.cos(a) * 7;
      y += Math.sin(a) * 7;
      d += `L${f(x)} ${f(y)}`;
    }
    paths.push(`<path d="${d}" class="${k % 9 === 0 ? 'p-signal' : 'p-ink'}"/>`);
  }
  return svg(paths.join(''));
};

const cloth = () => {
  const cols = 17;
  const rows = 10;
  const pt = (i: number, j: number) => {
    const u = i / (cols - 1);
    const sag = Math.sin(u * Math.PI) * j * 2.6;
    return [60 + u * 280 + Math.sin(j * 0.5 + u * 3) * j * 0.6, 30 + j * 19 + sag] as const;
  };
  const lines: string[] = [];
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const [x, y] = pt(i, j);
      if (i < cols - 1 && !(j > 6 && i === 9)) lines.push(`M${f(x)} ${f(y)}L${f(pt(i + 1, j)[0])} ${f(pt(i + 1, j)[1])}`);
      if (j < rows - 1) lines.push(`M${f(x)} ${f(y)}L${f(pt(i, j + 1)[0])} ${f(pt(i, j + 1)[1])}`);
    }
  const pins = Array.from({ length: cols }, (_, i) => i % 4 === 0 ? `<circle cx="${f(pt(i, 0)[0])}" cy="${f(pt(i, 0)[1])}" r="3" class="p-fill"/>` : '').join('');
  return svg(`<path d="${lines.join('')}" class="p-ink"/>${pins}`);
};

const path = () => {
  const c = 20;
  const cells: string[] = [];
  const walls = new Set(['5,2', '5,3', '5,4', '5,5', '5,6', '6,6', '7,6', '11,1', '11,2', '11,3', '11,4', '12,8', '13,8', '14,8', '15,8', '14,3', '15,3']);
  for (const w of walls) {
    const [x, y] = w.split(',').map(Number) as [number, number];
    cells.push(`<rect x="${x * c}" y="${y * c}" width="${c}" height="${c}" class="p-wall"/>`);
  }
  const route = [[2, 4], [3, 4], [4, 4], [4, 7], [8, 7], [8, 5], [10, 5], [12, 5], [12, 6], [16, 6], [17, 6]];
  const d = route.map(([x, y], i) => `${i ? 'L' : 'M'}${x! * c + c / 2} ${y! * c + c / 2}`).join('');
  let grid = '';
  for (let x = 0; x <= 400; x += c) grid += `M${x} 0V250`;
  for (let y = 0; y <= 250; y += c) grid += `M0 ${y}H400`;
  return svg(
    `<path d="${grid}" class="p-grid"/>${cells.join('')}<path d="${d}" class="p-route"/>` +
      `<circle cx="${2 * c + c / 2}" cy="${4 * c + c / 2}" r="5" class="p-fill"/><rect x="${17 * c + 4}" y="${6 * c + 4}" width="12" height="12" class="p-fill"/>`,
  );
};

const flock = () => {
  const r = rand(19);
  const birds: string[] = [];
  for (let k = 0; k < 70; k++) {
    const t = r();
    const cx = 60 + t * 280 + (r() - 0.5) * 50;
    const cy = 125 + Math.sin(t * 5) * 55 + (r() - 0.5) * 40;
    const a = Math.atan2(Math.cos(t * 5) * 55 * 5, 280) + (r() - 0.5) * 0.4;
    const p = (dx: number, dy: number) => `${f(cx + dx * Math.cos(a) - dy * Math.sin(a))} ${f(cy + dx * Math.sin(a) + dy * Math.cos(a))}`;
    birds.push(`<path d="M${p(6, 0)}L${p(-4, 3.2)}L${p(-4, -3.2)}Z" class="${k % 11 === 0 ? 'p-fill' : 'p-bird'}"/>`);
  }
  return svg(birds.join(''));
};

const POSTERS: Record<LabId, string> = { flow: flow(), cloth: cloth(), path: path(), flock: flock() };

export const lab = (c: Ctx) => {
  const t = c.dict.lab;
  return html`
    <section class="section lab" id="lab" aria-labelledby="lab-title">
      <div class="container">
        <header class="section-head">
          <p class="mono-label section-head__kicker">${t.kicker}</p>
          <h2 class="section-title" id="lab-title">${emphasis(t.title)}</h2>
          <p class="section-head__intro">${t.intro}</p>
        </header>
        <ul class="lab__grid" role="list">
          ${LAB_IDS.map(
            (id, i) => html`<li class="experiment reveal" data-experiment="${id}" data-label-run="${t.run}" data-label-pause="${t.pause}"
              data-label-resume="${t.resume}" data-label-loading="${t.loading}" data-label-unsupported="${t.unsupported}">
              <div class="experiment__viewport">
                <canvas class="experiment__canvas" aria-label="${t.items[id].title}"></canvas>
                <div class="experiment__poster" data-poster="${id}" aria-hidden="true">${raw(POSTERS[id])}</div>
                <button type="button" class="experiment__run" data-run>${icons.play}<span>${t.run}</span></button>
              </div>
              <div class="experiment__body">
                <p class="mono-label">EXP. ${String(i + 1).padStart(2, '0')}</p>
                <h3 class="experiment__title">${t.items[id].title}</h3>
                <p class="experiment__text">${t.items[id].text}</p>
                <p class="experiment__hint">${t.items[id].hint}</p>
                <div class="experiment__controls" data-controls hidden>
                  <button type="button" class="btn btn--ghost btn--sm" data-toggle>${icons.pause}<span>${t.pause}</span></button>
                  <button type="button" class="btn btn--ghost btn--sm" data-reset>${icons.reset}<span>${t.reset}</span></button>
                </div>
              </div>
            </li>`,
          )}
        </ul>
        <p class="lab__more"><a class="link-arrow" href="${homePath(c.l)}#work">${t.more}${icons.arrow}</a></p>
      </div>
    </section>
  `;
};
