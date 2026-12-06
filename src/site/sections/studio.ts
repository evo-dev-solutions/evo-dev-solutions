import { STACK } from '../../content/stack';
import { ENGINEER } from '../../content/studio';
import { TECH_CATEGORIES } from '../../content/types';
import type { Ctx } from '../context';
import { emphasis, html } from '../html';

// Technology map: chips grouped by category, each with the number of projects that use it; selecting one lists
// those projects in the readout (client: eco.ts).
const ecosystem = (c: Ctx) => {
  const t = c.dict.studio;
  return html`
    <div class="eco" data-eco data-used-in="${t.usedIn}">
      <div class="eco__head">
        <h3 class="eco__title">${t.ecosystemTitle}</h3>
        <p class="eco__intro">${t.ecosystemIntro}</p>
      </div>
      <div class="eco__nodes">
        ${TECH_CATEGORIES.filter((cat) => STACK.some((s) => s.category === cat)).map(
          (cat) => html`<div class="eco__group" data-category="${cat}">
            <p class="mono-label eco__cat">${t.categories[cat]}</p>
            <ul role="list" class="eco__list">
              ${STACK.filter((n) => n.category === cat).map(
                (n) => html`<li><button type="button" class="eco__node" data-node="${n.id}" data-projects="${n.projects.join('|')}" aria-pressed="false"
                  >${n.name}<span class="eco__n">${n.projects.length}</span></button></li>`,
              )}
            </ul>
          </div>`,
        )}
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
