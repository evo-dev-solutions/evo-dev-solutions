import { live } from '../../content/projects';
import { STACK } from '../../content/stack';
import { ENGINEER } from '../../content/studio';
import { TECH_CATEGORIES } from '../../content/types';
import type { Ctx } from '../context';
import { emphasis, html, raw } from '../html';

// Technology map. Technologies used by every product form a "foundation" band (drawing a link from each of
// them to all thirteen products would only produce noise). The others sit in a column facing the products,
// joined by curves; on wide screens the client places the nodes from the data-y positions computed here.
const isFoundation = (t: (typeof STACK)[number]) => t.projects.length === live.length;
const foundation = STACK.filter(isFoundation);
const specific = TECH_CATEGORIES.flatMap((cat) => STACK.filter((t) => t.category === cat && !isFoundation(t)));

const W = 1000;
const ROW = 46;
const H = Math.max(specific.length, live.length) * ROW;
const TX = 300; // technology column (right edge of the labels)
const PX = 700; // product column (left edge of the labels)
const rowY = (i: number, n: number) => H / 2 + (i - (n - 1) / 2) * ROW;
const techY = new Map(specific.map((t, i) => [t.id, rowY(i, specific.length)]));
const projY = new Map(live.map((p, i) => [p.slug, rowY(i, live.length)]));

const pct = (v: number, of: number) => ((v / of) * 100).toFixed(2);
const techsOf = (slug: string) => STACK.filter((t) => t.projects.includes(slug)).map((t) => t.id);

const ecosystem = (c: Ctx) => {
  const t = c.dict.studio;
  const curves = specific.flatMap((tn) =>
    tn.projects.map((slug) => {
      const y1 = techY.get(tn.id)!;
      const y2 = projY.get(slug)!;
      const m = (TX + PX) / 2;
      return `<path d="M${TX} ${y1.toFixed(1)}C${m} ${y1.toFixed(1)} ${m} ${y2.toFixed(1)} ${PX} ${y2.toFixed(1)}" data-t="${tn.id}" data-p="${slug}"/>`;
    }),
  );
  const techButton = (n: (typeof STACK)[number], y?: number) =>
    html`<li><button type="button" class="eco__node eco__node--tech" data-node="${n.id}" data-kind="tech" data-projects="${n.projects.join(' ')}"
      ${raw(y === undefined ? '' : `data-y="${pct(y, H)}"`)} aria-pressed="false">${n.name}</button></li>`;
  return html`
    <div class="eco" data-eco data-total="${live.length}" data-used-in="${t.usedIn}" data-all="${t.allProjects}">
      <div class="eco__head">
        <h3 class="eco__title">${t.ecosystemTitle}</h3>
        <p class="eco__intro">${t.ecosystemIntro}</p>
      </div>
      <div class="eco__foundation">
        <p class="mono-label eco__cat">${t.foundation} <span class="eco__count">${live.length}/${live.length}</span></p>
        <ul role="list" class="eco__list">${foundation.map((n) => techButton(n))}</ul>
      </div>
      <p class="mono-label eco__cat eco__cat--specific">${t.specific}</p>
      <div class="eco__graph" data-rows="${Math.max(specific.length, live.length)}">
        <svg class="eco__lines" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true" focusable="false">${raw(curves.join(''))}</svg>
        <div class="eco__nodes">
          ${TECH_CATEGORIES.filter((cat) => specific.some((s) => s.category === cat)).map(
            (cat) => html`<div class="eco__group" data-category="${cat}">
              <p class="mono-label eco__cat">${t.categories[cat]}</p>
              <ul role="list" class="eco__list">${specific.filter((n) => n.category === cat).map((n) => techButton(n, techY.get(n.id)))}</ul>
            </div>`,
          )}
          <div class="eco__group eco__group--projects">
            <ul role="list" class="eco__list">
              ${live.map(
                (p) => html`<li><button type="button" class="eco__node eco__node--project" data-node="${p.slug}" data-kind="project"
                  data-techs="${techsOf(p.slug).join(' ')}" data-y="${pct(projY.get(p.slug)!, H)}" aria-pressed="false">${p.name}</button></li>`,
              )}
            </ul>
          </div>
        </div>
      </div>
      <p class="eco__readout" aria-live="polite" data-eco-readout>${t.ecosystemHint}</p>
    </div>
  `;
};

export const studio = (c: Ctx) => {
  const t = c.dict.studio;
  const e = ENGINEER;
  return html`
    <section class="section studio" id="studio" aria-labelledby="studio-title">
      <div class="container">
        <header class="section-head">
          <p class="mono-label section-head__kicker">${t.kicker}</p>
          <h2 class="section-title" id="studio-title">${emphasis(t.title)}</h2>
        </header>
        <div class="studio__intro">
          ${e.photo ? html`<img class="studio__photo" src="${e.photo}" alt="${e.name ?? ''}" width="480" height="600" loading="lazy" />` : ''}
          <div>
            ${e.name ? html`<p class="studio__name">${e.name}${e.location ? html` · <span>${e.location}</span>` : ''}</p>` : ''}
            <p class="studio__lead">${t.intro}</p>
            <p class="studio__text">${t.partner}</p>
          </div>
        </div>
        <h3 class="mono-label studio__principles-title">${t.principlesTitle}</h3>
        <ol class="principles" role="list">
          ${t.principles.map(
            ([title, text], i) => html`<li class="principle reveal">
              <span class="principle__num mono-label">${String(i + 1).padStart(2, '0')}</span>
              <h4 class="principle__title">${title}</h4>
              <p class="principle__text">${text}</p>
            </li>`,
          )}
        </ol>
        ${ecosystem(c)}
      </div>
    </section>
  `;
};
