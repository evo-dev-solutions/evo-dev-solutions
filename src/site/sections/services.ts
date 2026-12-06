import { live } from '../../content/projects';
import { SERVICES } from '../../content/services';
import type { Ctx } from '../context';
import { emphasis, html } from '../html';
import { icons } from '../icons';
import { servicePath, workPath } from '../urls';

export const proofLinks = (c: Ctx, slugs: string[]) =>
  slugs.length
    ? html`<p class="proof-links"><span class="mono-label">${c.dict.services.proof}</span> ${slugs.map((s) => {
        const p = live.find((x) => x.slug === s)!;
        return html`<a href="${workPath(c.l, s)}">${p.name}</a>`;
      })}</p>`
    : html`<p class="proof-links proof-links--none">${c.dict.services.proofNone}</p>`;

export const services = (c: Ctx) => {
  const t = c.dict.services;
  return html`
    <section class="section services" id="services" aria-labelledby="services-title">
      <div class="container">
        <header class="section-head">
          <p class="mono-label section-head__kicker">${t.kicker}</p>
          <h2 class="section-title" id="services-title">${emphasis(t.title)}</h2>
          <p class="section-head__intro">${t.intro}</p>
        </header>
        <div class="explorer" data-explorer>
          <div class="explorer__tabs" role="tablist" aria-label="${t.kicker}" aria-orientation="vertical">
            ${SERVICES.map(
              (s, i) => html`<button class="explorer__tab" role="tab" id="tab-${s.id}" aria-controls="panel-${s.id}" aria-selected="${i === 0 ? 'true' : 'false'}"
                tabindex="${i === 0 ? '0' : '-1'}" data-service="${s.id}">
                <span class="explorer__num mono-label">${String(i + 1).padStart(2, '0')}</span><span class="explorer__name">${t.items[s.id].title}</span>
              </button>`,
            )}
          </div>
          <div class="explorer__stage" aria-hidden="true">
            <canvas data-service-stage></canvas>
            <span class="explorer__stage-label mono-label" data-stage-label>${t.items.web.title}</span>
          </div>
          <div class="explorer__panels">
            ${SERVICES.map(
              (s, i) => html`<div class="explorer__panel" role="tabpanel" id="panel-${s.id}" aria-labelledby="tab-${s.id}" tabindex="0" ${i ? html`data-inactive` : ''}>
                <h3 class="explorer__panel-title">${t.items[s.id].title}</h3>
                <p class="explorer__lead">${t.items[s.id].lead}</p>
                <ul class="ticks" role="list">${t.items[s.id].list.map((x) => html`<li>${icons.check}${x}</li>`)}</ul>
                ${proofLinks(c, s.proof)}
                <a class="link-arrow" href="${servicePath(c.l, s.id)}">${t.learnMore}${icons.arrow}</a>
              </div>`,
            )}
          </div>
        </div>
      </div>
    </section>
  `;
};
