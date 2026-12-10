import { portfolioTotals } from '../../content/portfolio';
import { SERVICES } from '../../content/services';
import type { Ctx } from '../context';
import { emphasis, fill, html } from '../html';
import { icons } from '../icons';
import { homePath, servicePath } from '../urls';

// The hero canvas draws, in particles, one illustration per capability (files written by the build to /art/).
const SEQUENCE = SERVICES.map((s) => s.id);

export const hero = (c: Ctx) => {
  const t = c.dict.hero;
  const home = homePath(c.l);
  const fmt = new Intl.NumberFormat(c.dict.tag);
  const T = portfolioTotals;
  const stats: [string, string][] = [
    [String(T.apps), t.stats[0]],
    [`${fmt.format(Math.floor(T.installs / 100) * 100)}+`, t.stats[1]],
    [String(T.platforms), t.stats[2]],
  ];
  const shots = SEQUENCE.map((id) => `${id}|${c.dict.services.items[id].title}|/art/hero-${id}.svg|${servicePath(c.l, id)}`).join(';');
  return html`
    <section class="hero" aria-labelledby="hero-title" data-hero>
      <div class="hero__stage" aria-hidden="true">
        <div class="hero__aurora"><span></span><span></span><span></span></div>
        <canvas class="hero__canvas" data-hero-canvas data-shots="${shots}"></canvas>
        <div class="hero__fallback">
          <img src="/art/hero-web.svg" alt="" width="640" height="420" decoding="async" fetchpriority="low" />
        </div>
        <div class="hero__grid"></div>
      </div>
      <div class="container hero__inner">
        <h1 class="hero__title" id="hero-title">${emphasis(t.title)}</h1>
        <p class="hero__sub reveal">${t.subtitle}</p>
        <div class="hero__ctas reveal">
          <a class="btn btn--signal btn--lg" href="${home}#contact">${t.ctaPrimary}${icons.arrow}</a>
          <a class="btn btn--ghost btn--lg" href="${home}#work">${t.ctaSecondary}</a>
        </div>
        <ul class="hero__proof reveal" role="list">
          ${stats.map(([n, label]) => html`<li><b>${n}</b><span>${label}</span></li>`)}
        </ul>
      </div>
      <a class="hero__figure" href="${servicePath(c.l, SEQUENCE[0]!)}" data-hero-figure>
        <span class="mono-label">FIG. <span data-hero-index>01</span> — ${t.figure}</span>
        <span class="hero__figure-name" data-hero-name>${c.dict.services.items[SEQUENCE[0]!].title}</span>
      </a>
      <div class="hero__meta container" aria-hidden="true">
        <span class="mono-label">WEB · iOS · ANDROID · WINDOWS · MACOS · LINUX</span>
        <span class="hero__scroll mono-label"><span class="hero__scroll-line"></span>${t.scroll}</span>
      </div>
    </section>
  `;
};

export const proof = (c: Ctx) => {
  const t = c.dict.proof;
  const fmt = new Intl.NumberFormat(c.dict.tag);
  const T = portfolioTotals;
  // Installs: the sum of the Google Play bands' lower bounds, rounded down to the hundred.
  const installs = Math.floor(T.installs / 100) * 100;
  const items: [string, string][] = [
    [String(T.apps), t.apps],
    [`${fmt.format(installs)}+`, t.installs],
    [String(T.projects), t.projects],
    [fmt.format(T.stars), t.stars],
    [String(T.platforms), t.platforms],
  ];
  const date = new Intl.DateTimeFormat(c.dict.tag, { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(T.scannedAt));
  return html`
    <section class="proof" aria-labelledby="proof-title">
      <div class="container">
        <h2 class="mono-label" id="proof-title">${t.title}</h2>
        <ul class="proof__list" role="list">
          ${items.map(
            ([n, label]) => html`<li class="proof__item reveal">
              <span class="proof__value" data-count>${n}</span><span class="proof__label">${label}</span>
            </li>`,
          )}
        </ul>
        <p class="proof__note">${fill(t.note, { date })}</p>
      </div>
    </section>
  `;
};
