import { FEATURED, live, totals } from '../../content/projects';
import type { Ctx } from '../context';
import { emphasis, html } from '../html';
import { icons } from '../icons';
import { homePath, workPath } from '../urls';

// The hero canvas assembles particles into screenshots of the live products, in this order.
const SEQUENCE = [...FEATURED, 'earth-timeline', 'algoverse', 'devdna'];

export const hero = (c: Ctx) => {
  const t = c.dict.hero;
  const home = homePath(c.l);
  const shots = SEQUENCE.map((slug) => {
    const p = live.find((x) => x.slug === slug)!;
    return `${slug}|${p.name}|/shots/${slug}-desktop-640.webp|${workPath(c.l, slug)}`;
  }).join(';');
  return html`
    <section class="hero" aria-labelledby="hero-title" data-hero>
      <div class="hero__stage" aria-hidden="true">
        <canvas class="hero__canvas" data-hero-canvas data-shots="${shots}"></canvas>
        <div class="hero__fallback">
          <img src="/shots/codecity-desktop-640.webp" alt="" width="640" height="400" decoding="async" fetchpriority="low" />
        </div>
        <div class="hero__grid"></div>
      </div>
      <div class="container hero__inner">
        <p class="eyebrow reveal"><span class="pulse" aria-hidden="true"></span>${t.kicker}</p>
        <h1 class="hero__title" id="hero-title">${emphasis(t.title)}</h1>
        <p class="hero__sub reveal">${t.subtitle}</p>
        <div class="hero__ctas reveal">
          <a class="btn btn--signal btn--lg" href="${home}#contact">${t.ctaPrimary}${icons.arrow}</a>
          <a class="btn btn--ghost btn--lg" href="${home}#work">${t.ctaSecondary}</a>
        </div>
      </div>
      <a class="hero__figure" href="${workPath(c.l, SEQUENCE[0]!)}" data-hero-figure>
        <span class="mono-label">FIG. <span data-hero-index>01</span> — ${t.figure}</span>
        <span class="hero__figure-name" data-hero-name>CodeCity</span>
      </a>
      <div class="hero__meta container" aria-hidden="true">
        <span class="mono-label">${totals.live} / ${totals.live + totals.soon}</span>
        <span class="hero__scroll mono-label"><span class="hero__scroll-line"></span>${t.scroll}</span>
      </div>
    </section>
  `;
};

export const proof = (c: Ctx) => {
  const t = c.dict.proof;
  const fmt = new Intl.NumberFormat(c.dict.tag);
  const items: [number, string][] = [
    [totals.live, t.live],
    [totals.tests, t.tests],
    [totals.lines, t.lines],
    [totals.zeroDeps, t.zeroDeps],
    [totals.bilingual, t.bilingual],
  ];
  return html`
    <section class="proof" aria-labelledby="proof-title">
      <div class="container">
        <h2 class="mono-label" id="proof-title">${t.title}</h2>
        <ul class="proof__list" role="list">
          ${items.map(
            ([n, label]) => html`<li class="proof__item reveal">
              <span class="proof__value" data-count="${n}">${fmt.format(n)}</span><span class="proof__label">${label}</span>
            </li>`,
          )}
        </ul>
        <p class="proof__note">${t.note}</p>
      </div>
    </section>
  `;
};
