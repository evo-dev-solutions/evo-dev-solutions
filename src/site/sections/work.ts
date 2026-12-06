// Selected work across every platform: four featured panels with illustrations, a shelf of published apps, then
// the full filterable index. Screenshots are kept for the open-source case studies; here, drawings and app icons.
import { FEATURED_WORK, WORK, WORK_KINDS, type WorkItem } from '../../content/portfolio';
import { FEATURED_ART, KIND_EMBLEM } from '../art';
import type { Ctx } from '../context';
import { emphasis, fill, html, raw } from '../html';
import { icons } from '../icons';

/** A short alias kept for case-study pages, which still show a product's capture in device frames. */
export { devices } from './devices';

const platformList = (c: Ctx, w: WorkItem) =>
  html`<ul class="platforms" role="list">${w.platforms.map((p) => html`<li class="platform">${c.dict.work.platforms[p]}</li>`)}</ul>`;

const linkIcon = (kind: WorkItem['links'][number]['kind']) => (kind === 'source' ? icons.github : icons.external);

const links = (c: Ctx, w: WorkItem, cls = 'link-plain') =>
  w.links.map((l) => html`<a class="${cls}" href="${l.url}" rel="noopener" target="_blank">${c.dict.work.links[l.kind]}${linkIcon(l.kind)}</a>`);

const metric = (c: Ctx, w: WorkItem) => {
  const fmt = new Intl.NumberFormat(c.dict.tag);
  // Install bands under a thousand say little; they are left out rather than shown.
  if (w.downloads && /[KMB]\+$/.test(w.downloads)) return html`<span class="metric"><strong>${w.downloads}</strong> ${c.dict.work.installs}</span>`;
  if (w.stars) return html`<span class="metric"><strong>${fmt.format(w.stars)}</strong> ${c.dict.work.stars}</span>`;
  return '';
};

/** Cards shown before "show all". */
const MORE = 12;

export const work = (c: Ctx) => {
  const t = c.dict.work;
  const featured = FEATURED_WORK.map((id) => WORK.find((w) => w.id === id)!);
  return html`
    <section class="section work" id="work" aria-labelledby="work-title">
      <div class="container">
        <header class="section-head">
          <p class="mono-label section-head__kicker">${t.kicker}</p>
          <h2 class="section-title" id="work-title">${emphasis(t.title)}</h2>
          <p class="section-head__intro">${t.intro}</p>
        </header>

        <ol class="showcase" role="list">
          ${featured.map(
            (w, i) => html`
              <li class="showcase__item reveal">
                <article class="feature ${i % 2 ? 'feature--flip' : ''}" aria-labelledby="f-${w.id}">
                  <div class="feature__media feature__media--art" data-art-host>${raw(FEATURED_ART[w.id]!())}</div>
                  <div class="feature__body">
                    <p class="mono-label"><span class="feature__index">${String(i + 1).padStart(2, '0')}</span> · ${t.kinds[w.kind]}</p>
                    <h3 class="feature__title" id="f-${w.id}">${w.icon ? html`<img class="app-icon app-icon--lg" src="${w.icon}" alt="" width="56" height="56" loading="lazy" />` : ''}${w.name}</h3>
                    <p class="feature__summary">${t.items[w.id]}</p>
                    <p class="feature__detail">${t.featured[w.id]}</p>
                    ${platformList(c, w)}
                    <div class="feature__links">${metric(c, w)}${links(c, w, 'btn btn--ghost btn--sm')}</div>
                  </div>
                </article>
              </li>
            `,
          )}
        </ol>

        <h3 class="mono-label index-title">${t.indexTitle}</h3>
        <div class="filters" role="group" aria-label="${t.indexTitle}" data-filters>
          <button type="button" class="chip" aria-pressed="true" data-filter="all">${t.all} <span class="chip__count">${WORK.length}</span></button>
          ${WORK_KINDS.map(
            (k) =>
              html`<button type="button" class="chip" aria-pressed="false" data-filter="${k}">${t.kinds[k]} <span class="chip__count">${WORK.filter((w) => w.kind === k).length}</span></button>`,
          )}
        </div>
        <ul class="cards" role="list" data-cards>
          ${WORK.map(
            (w, i) => html`<li class="card" data-kind="${w.kind}" ${raw(i >= MORE ? 'data-more' : '')}>
              <div class="card__head">
                ${w.icon ? html`<img class="app-icon app-icon--sm" src="${w.icon}" alt="" width="40" height="40" loading="lazy" decoding="async" />` : html`<span class="card__emblem">${raw(KIND_EMBLEM[w.kind])}</span>`}
                <span class="mono-label card__kind">${t.kinds[w.kind]}</span>
                ${metric(c, w)}
              </div>
              <h4 class="card__title">${w.name}</h4>
              <p class="card__text">${t.items[w.id]}</p>
              <p class="card__tech mono-label">${[...w.platforms.map((p) => t.platforms[p]), ...w.tech].slice(0, 5).join(' · ')}</p>
              <div class="card__links">${links(c, w)}</div>
            </li>`,
          )}
        </ul>
        <p class="cards__more"><button type="button" class="btn btn--ghost" data-more-btn>${fill(t.showAll, { n: WORK.length })}</button></p>
      </div>
    </section>
  `;
};
