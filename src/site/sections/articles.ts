import { ARTICLES, UI, articleLang, type Article } from '../../content/articles';
import type { Ctx } from '../context';
import { emphasis, html } from '../html';
import { icons } from '../icons';
import { articlePath, articlesPath } from '../urls';

/** Locale used for article URLs and text: French for French, English for everything else. */
export const articleLocale = (c: Ctx) => articleLang(c.l);

export const articleCard = (c: Ctx, a: Article) => {
  const al = articleLocale(c);
  const u = UI[al];
  const copy = a[al];
  return html`<li class="card article-card reveal" ${al !== c.l ? html`lang="${al}"` : ''}>
    <span class="mono-label card__kind">${u.domains[a.domain]} · ${a.minutes} ${u.minutes}</span>
    <h3 class="card__title"><a class="stretch" href="${articlePath(al, a.slug)}">${copy.title}</a></h3>
    <p class="card__text">${copy.excerpt}</p>
    <span class="link-arrow">${u.read}${icons.arrow}</span>
  </li>`;
};

/** Home-page teaser: the three newest articles. */
export const articlesTeaser = (c: Ctx) => {
  const al = articleLocale(c);
  const u = UI[al];
  return html`
    <section class="section articles" id="articles" aria-labelledby="articles-title" ${al !== c.l ? html`lang="${al}"` : ''}>
      <div class="container">
        <header class="section-head reveal">
          <h2 class="section-title" id="articles-title">${emphasis(u.title)}</h2>
          <p class="section-head__intro">${u.intro}</p>
        </header>
        <ul class="cards cards--articles" role="list">${ARTICLES.slice(0, 3).map((a) => articleCard(c, a))}</ul>
        <p class="articles__all"><a class="btn btn--ghost" href="${articlesPath(al)}">${u.all}${icons.arrow}</a></p>
      </div>
    </section>
  `;
};
