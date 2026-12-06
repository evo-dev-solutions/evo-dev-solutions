// The thirteen open-source products mounted on this site: one compact section, each linking to its case study
// and to the live product. Measured totals come from generated/facts.json.
import { summaryOf } from '../../content/i18n';
import { HUE, KIND, demoUrl, ordered, repoUrl, soon, totals } from '../../content/projects';
import type { Ctx } from '../context';
import { emphasis, fill, html, raw } from '../html';
import { icons } from '../icons';
import { workPath } from '../urls';

/** A small generative mark per product: concentric arcs tinted by the product's hue. */
const mark = (slug: string, i: number) => {
  const hue = HUE[slug] ?? 170;
  const arcs = [0, 1, 2]
    .map((k) => {
      const r = 8 + k * 6;
      const a0 = ((i * 47 + k * 110) % 360) * (Math.PI / 180);
      const a1 = a0 + Math.PI * (0.7 + k * 0.35);
      const p = (a: number) => `${(24 + Math.cos(a) * r).toFixed(1)} ${(24 + Math.sin(a) * r).toFixed(1)}`;
      return `<path d="M${p(a0)}A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)}"/>`;
    })
    .join('');
  return `<svg class="os-mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false" data-hue="${hue}">${arcs}<circle cx="24" cy="24" r="3"/></svg>`;
};

export const openSource = (c: Ctx) => {
  const t = c.dict.openSource;
  const fmt = new Intl.NumberFormat(c.dict.tag);
  return html`
    <section class="section opensource" id="open-source" aria-labelledby="os-title">
      <div class="container">
        <header class="section-head">
          <p class="mono-label section-head__kicker">${t.kicker}</p>
          <h2 class="section-title" id="os-title">${emphasis(t.title)}</h2>
          <p class="section-head__intro">${t.intro}</p>
        </header>
        <p class="os-stats mono-label">${fill(t.stats, { tests: fmt.format(totals.tests), lines: fmt.format(totals.lines), zero: String(totals.zeroDeps) })}</p>
        <ol class="os-grid" role="list">
          ${ordered.map((p, i) => {
            const repo = repoUrl(p);
            return html`<li class="os-item reveal">
              <a class="os-item__main" href="${workPath(c.l, p.slug)}">
                ${raw(mark(p.slug, i))}
                <span class="mono-label os-item__kind">${String(i + 1).padStart(2, '0')} · ${t.kinds[KIND[p.slug]!]}</span>
                <span class="os-item__name">${p.name}</span>
                <span class="os-item__text">${summaryOf(c.l, p.slug)}</span>
                <span class="link-arrow os-item__cta">${t.caseStudy}${icons.arrow}</span>
              </a>
              <span class="os-item__links">
                <a class="link-plain" href="${demoUrl(p.slug, c.l)}">${t.openDemo}${icons.external}</a>
                ${repo ? html`<a class="link-plain" href="${repo}" rel="noopener" target="_blank">${t.source}${icons.github}</a>` : ''}
              </span>
            </li>`;
          })}
        </ol>
        <div class="workshop reveal">
          <p class="mono-label">${t.soonTitle}</p>
          <ul role="list" class="workshop__list">
            ${soon.map((p) => html`<li><span class="workshop__name">${p.name}</span> <span class="workshop__text">${summaryOf(c.l, p.slug)}</span> <span class="tag">${t.soonLabel}</span></li>`)}
          </ul>
          <p class="workshop__note">${t.soonText}</p>
        </div>
      </div>
    </section>
  `;
};
