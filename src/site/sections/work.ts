import { summaryOf } from '../../content/i18n';
import { FEATURED, KIND, demoUrl, facts, live, ordered, records, repoUrl, soon } from '../../content/projects';
import { PROJECT_KINDS } from '../../content/types';
import type { Ctx } from '../context';
import { emphasis, html } from '../html';
import { icons } from '../icons';
import { workPath } from '../urls';

/** A desktop screenshot in a browser frame, with the phone capture overlapping it. Tilts with the pointer. */
export const devices = (slug: string, name: string, eager = false) => html`
  <div class="devices" data-tilt>
    <div class="devices__browser">
      <div class="devices__bar" aria-hidden="true"><span class="devices__url">evo-dev-solutions.netlify.app/${slug}/</span></div>
      <img src="/shots/${slug}-desktop-640.webp" srcset="/shots/${slug}-desktop-640.webp 640w, /shots/${slug}-desktop.webp 1280w"
        sizes="(min-width: 1100px) 50vw, 92vw" width="1280" height="800" alt="${name}, desktop" loading="${eager ? 'eager' : 'lazy'}" decoding="async" />
    </div>
    <div class="devices__phone">
      <img src="/shots/${slug}-mobile.webp" width="780" height="1688" alt="${name}, mobile" loading="lazy" decoding="async" />
    </div>
  </div>
`;

const factsLine = (c: Ctx, slug: string) => {
  const f = facts[slug]!;
  const t = c.dict.caseStudy;
  return html`<dl class="facts-inline">
    <div><dt>${t.unitTests}</dt><dd>${f.unitTests}</dd></div>
    <div><dt>${t.e2eTests}</dt><dd>${f.e2eTests}</dd></div>
    <div><dt>${t.jsGzip}</dt><dd>${f.jsGzipKB}</dd></div>
    <div><dt>${t.runtimeDeps}</dt><dd>${f.runtimeDependencies.length}</dd></div>
  </dl>`;
};

export const work = (c: Ctx) => {
  const t = c.dict.work;
  const featured = FEATURED.map((s) => live.find((p) => p.slug === s)!);
  const rest = ordered.filter((p) => !FEATURED.includes(p.slug));
  return html`
    <section class="section work" id="work" aria-labelledby="work-title">
      <div class="container">
        <header class="section-head">
          <p class="mono-label section-head__kicker">${t.kicker}</p>
          <h2 class="section-title" id="work-title">${emphasis(t.title)}</h2>
          <p class="section-head__intro">${t.intro}</p>
        </header>
        <div class="filters" role="group" aria-label="${t.kicker}" data-filters>
          <button type="button" class="chip" aria-pressed="true" data-filter="all">${t.all} <span class="chip__count">${live.length}</span></button>
          ${PROJECT_KINDS.map(
            (k) =>
              html`<button type="button" class="chip" aria-pressed="false" data-filter="${k}">${t.kinds[k]} <span class="chip__count">${live.filter((p) => KIND[p.slug] === k).length}</span></button>`,
          )}
        </div>

        <ol class="showcase" role="list">
          ${featured.map((p, i) => {
            const repo = repoUrl(p);
            return html`
              <li class="showcase__item reveal" data-kind="${KIND[p.slug]!}">
                <article class="feature ${i % 2 ? 'feature--flip' : ''}" aria-labelledby="f-${p.slug}">
                  <div class="feature__media">${devices(p.slug, p.name, i === 0)}</div>
                  <div class="feature__body">
                    <p class="mono-label"><span class="feature__index">${String(records.indexOf(p) + 1).padStart(2, '0')}</span> · ${t.kinds[KIND[p.slug]!]}</p>
                    <h3 class="feature__title" id="f-${p.slug}"><a href="${workPath(c.l, p.slug)}" class="stretch">${p.name}</a></h3>
                    <p class="feature__summary">${summaryOf(c.l, p.slug)}</p>
                    ${factsLine(c, p.slug)}
                    <div class="feature__links">
                      <span class="link-arrow">${t.caseStudy}${icons.arrow}</span>
                      <a class="link-plain above" href="${demoUrl(p.slug, c.l)}">${t.openDemo}${icons.external}</a>
                      ${repo ? html`<a class="link-plain above" href="${repo}" rel="noopener" target="_blank">${t.source}${icons.github}</a>` : ''}
                    </div>
                  </div>
                </article>
              </li>
            `;
          })}
        </ol>

        <h3 class="mono-label index-title">${t.indexTitle}</h3>
        <ol class="index" role="list" data-index>
          ${rest.map(
            (p) => html`
              <li class="index__row reveal" data-kind="${KIND[p.slug]!}">
                <a class="index__link" href="${workPath(c.l, p.slug)}" data-preview="/shots/${p.slug}-desktop-640.webp">
                  <span class="index__num mono-label">${String(records.indexOf(p) + 1).padStart(2, '0')}</span>
                  <span class="index__name">${p.name}</span>
                  <span class="index__summary">${summaryOf(c.l, p.slug)}</span>
                  <span class="index__kind mono-label">${t.kinds[KIND[p.slug]!]}</span>
                  <span class="index__arrow">${icons.arrow}</span>
                </a>
              </li>
            `,
          )}
        </ol>
        <div class="index-preview" aria-hidden="true" data-index-preview><img alt="" width="640" height="400" /></div>

        <div class="workshop reveal">
          <p class="mono-label">${t.soonTitle}</p>
          <ul role="list" class="workshop__list">
            ${soon.map((p) => html`<li><span class="workshop__name">${p.name}</span> <span class="workshop__text">${summaryOf(c.l, p.slug)}</span> <span class="tag">${t.soonLabel}</span></li>`)}
          </ul>
          <p class="workshop__note">${t.soonText}</p>
        </div>
        <p class="work__nature mono-label">${t.nature} · ${t.demoLanguages}</p>
      </div>
    </section>
  `;
};
