import { summaryOf } from '../content/i18n';
import { HUE, KIND, demoUrl, facts, ordered, records, repoUrl } from '../content/projects';
import { SERVICES } from '../content/services';
import { ORIGIN } from '../content/studio';
import type { ServiceId } from '../content/types';
import type { Ctx, Page } from './context';
import { emphasis, html, plain } from './html';
import { icons } from './icons';
import { alternatesFor } from './layout';
import { contact } from './sections/contact';
import { hero, proof } from './sections/hero';
import { lab } from './sections/lab';
import { process } from './sections/process';
import { proofLinks, services } from './sections/services';
import { studio } from './sections/studio';
import { devices, work } from './sections/work';
import { absolute, homePath, servicePath, thanksPath, workPath } from './urls';

export const homePage = (c: Ctx): Page => ({
  path: homePath(c.l),
  title: c.dict.meta.title,
  description: c.dict.meta.description,
  alternates: alternatesFor(homePath),
  bodyClass: 'page-home',
  body: String(html`${hero(c)}${proof(c)}${work(c)}${services(c)}${lab(c)}${process(c)}${studio(c)}${contact(c)}`),
  jsonLd: [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Evo Dev Solutions', url: absolute(homePath(c.l)), inLanguage: c.dict.tag },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: c.dict.work.kicker,
      itemListElement: ordered.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: absolute(workPath(c.l, p.slug)), name: p.name })),
    },
  ],
});

const ctaBand = (c: Ctx) => html`
  <section class="cta-band">
    <div class="container cta-band__inner">
      <h2 class="cta-band__title">${c.dict.caseStudy.ctaTitle}</h2>
      <p>${c.dict.caseStudy.ctaText}</p>
      <a class="btn btn--signal btn--lg" href="${homePath(c.l)}#contact">${c.dict.nav.start}${icons.arrow}</a>
    </div>
  </section>
`;

export const workPage = (c: Ctx, slug: string): Page => {
  const p = records.find((r) => r.slug === slug)!;
  const copy = c.projects[slug]!;
  const f = facts[slug]!;
  const t = c.dict.caseStudy;
  const w = c.dict.work;
  const i = ordered.findIndex((x) => x.slug === slug);
  const prev = ordered[(i - 1 + ordered.length) % ordered.length]!;
  const next = ordered[(i + 1) % ordered.length]!;
  const repo = repoUrl(p);
  const summary = summaryOf(c.l, slug);
  const body = html`
    <article class="case" data-hue="${HUE[slug] ?? 170}">
      <header class="case__hero container">
        <a class="link-back mono-label" href="${homePath(c.l)}#work">${icons.arrowLeft}${t.back}</a>
        <p class="mono-label case__kicker">${String(records.indexOf(p) + 1).padStart(2, '0')} · ${w.kinds[KIND[slug]!]}</p>
        <h1 class="case__title">${p.name}</h1>
        <p class="case__summary">${summary}</p>
        <div class="case__actions">
          <a class="btn btn--signal btn--lg" href="${demoUrl(slug, c.l)}">${w.openDemo}${icons.external}</a>
          ${repo ? html`<a class="btn btn--ghost btn--lg" href="${repo}" rel="noopener" target="_blank">${icons.github}${w.source}</a>` : ''}
        </div>
        <p class="mono-label case__nature">${w.nature} · ${w.demoLanguages} · ${f.license ?? 'MIT'}</p>
      </header>
      <div class="case__stage container">${devices(slug, p.name, true)}</div>

      <div class="container case__grid">
        <section class="case__block" aria-labelledby="h-problem">
          <h2 class="mono-label" id="h-problem">${t.problem}</h2>
          <p class="case__lead">${copy.problem}</p>
        </section>
        <section class="case__block" aria-labelledby="h-approach">
          <h2 class="mono-label" id="h-approach">${t.approach}</h2>
          <p class="case__lead">${copy.approach}</p>
        </section>
      </div>

      <section class="container case__section" aria-labelledby="h-arch">
        <h2 class="mono-label" id="h-arch">${t.architecture}</h2>
        <ol class="pipeline" role="list">
          ${copy.architecture.map((stage, n) => html`<li class="pipeline__node"><span class="mono-label">${String(n + 1).padStart(2, '0')}</span>${stage}</li>`)}
        </ol>
      </section>

      <div class="container case__grid">
        <section class="case__block" aria-labelledby="h-features">
          <h2 class="mono-label" id="h-features">${t.features}</h2>
          <ol class="numbered" role="list">${copy.features.map((x) => html`<li>${x}</li>`)}</ol>
        </section>
        <section class="case__block" aria-labelledby="h-challenges">
          <h2 class="mono-label" id="h-challenges">${t.challenges}</h2>
          <ol class="numbered" role="list">${copy.challenges.map((x) => html`<li>${x}</li>`)}</ol>
        </section>
      </div>

      <section class="container case__section" aria-labelledby="h-facts">
        <h2 class="mono-label" id="h-facts">${t.facts}</h2>
        <dl class="facts">
          <div><dd>${f.unitTests}</dd><dt>${t.unitTests}</dt></div>
          <div><dd>${f.e2eTests}</dd><dt>${t.e2eTests}</dt></div>
          <div><dd>${f.jsGzipKB}</dd><dt>${t.jsGzip}</dt></div>
          <div><dd>${f.runtimeDependencies.length ? f.runtimeDependencies.join(', ') : '0'}</dd><dt>${t.runtimeDeps}</dt></div>
          <div><dd>${new Intl.NumberFormat(c.dict.tag).format(f.typescriptLines)}</dd><dt>${t.lines}</dt></div>
          <div><dd>${f.commits}</dd><dt>${t.commits}</dt></div>
        </dl>
        <p class="facts__note">${t.factsNote}</p>
        <h3 class="mono-label case__stack-title">${t.stack}</h3>
        <ul class="chips" role="list">
          <li class="tag">TypeScript</li>
          ${f.features.map((x) => html`<li class="tag">${t.features_[x]}</li>`)}
          ${[...f.runtimeDependencies, ...f.devTools.filter((d) => !['typescript', '@eslint/js', 'typescript-eslint'].includes(d))].map((d) => html`<li class="tag tag--quiet">${d}</li>`)}
        </ul>
      </section>

      <nav class="case__pager container" aria-label="${t.next}">
        <a class="pager pager--prev" href="${workPath(c.l, prev.slug)}"><span class="mono-label">${icons.arrowLeft}${t.previous}</span><span class="pager__name">${prev.name}</span></a>
        <a class="pager pager--next" href="${workPath(c.l, next.slug)}"><span class="mono-label">${t.next}${icons.arrow}</span><span class="pager__name">${next.name}</span></a>
      </nav>
    </article>
    ${ctaBand(c)}
  `;
  return {
    path: workPath(c.l, slug),
    title: `${p.name} — ${summary.split(/[:.]/)[0]} | Evo Dev Solutions`,
    description: `${summary} ${copy.approach}`.slice(0, 300),
    alternates: alternatesFor((l) => workPath(l, slug)),
    image: `/og/${slug}.jpg`,
    bodyClass: 'page-case',
    body: String(body),
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: p.name,
        description: summary,
        url: `${ORIGIN}/${slug}/`,
        applicationCategory: KIND[slug] === 'tools' ? 'DeveloperApplication' : 'EducationalApplication',
        operatingSystem: 'Web browser',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
        isAccessibleForFree: true,
        license: 'https://opensource.org/licenses/MIT',
        author: { '@type': 'Organization', name: 'Evo Dev Solutions', url: `${ORIGIN}/` },
        ...(repo ? { sameAs: repo } : {}),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Evo Dev Solutions', item: absolute(homePath(c.l)) },
          { '@type': 'ListItem', position: 2, name: c.dict.nav.work, item: `${absolute(homePath(c.l))}#work` },
          { '@type': 'ListItem', position: 3, name: p.name, item: absolute(workPath(c.l, slug)) },
        ],
      },
    ],
  };
};

export const servicePage = (c: Ctx, id: ServiceId): Page => {
  const t = c.dict.services;
  const s = t.items[id];
  const meta = SERVICES.find((x) => x.id === id)!;
  const body = html`
    <article class="service-page">
      <header class="container case__hero">
        <a class="link-back mono-label" href="${homePath(c.l)}#services">${icons.arrowLeft}${t.kicker}</a>
        <p class="mono-label case__kicker">${String(SERVICES.indexOf(meta) + 1).padStart(2, '0')} · ${t.kicker}</p>
        <h1 class="case__title case__title--service">${s.title}</h1>
        <p class="case__summary">${s.lead}</p>
        <a class="btn btn--signal btn--lg" href="${homePath(c.l)}#contact">${t.pageCta}${icons.arrow}</a>
      </header>
      <div class="container case__grid">
        <section class="case__block">${s.body.map((para) => html`<p class="case__lead">${para}</p>`)}</section>
        <section class="case__block" aria-labelledby="h-list">
          <h2 class="mono-label" id="h-list">${t.kicker}</h2>
          <ul class="ticks" role="list">${s.list.map((x) => html`<li>${icons.check}${x}</li>`)}</ul>
          <h2 class="mono-label" id="h-outcomes">${t.outcomes}</h2>
          <ol class="numbered" role="list">${s.outcomes.map((x) => html`<li>${x}</li>`)}</ol>
        </section>
      </div>
      <section class="container case__section">
        ${proofLinks(c, meta.proof)}
        ${meta.proof.length
          ? html`<ul class="proof-cards" role="list">
              ${meta.proof.map((slug) => {
                const p = records.find((r) => r.slug === slug)!;
                return html`<li><a class="proof-card" href="${workPath(c.l, slug)}">
                  <img src="/shots/${slug}-desktop-640.webp" width="640" height="400" alt="${p.name}" loading="lazy" decoding="async" />
                  <span class="proof-card__name">${p.name}</span><span class="proof-card__text">${summaryOf(c.l, slug)}</span></a></li>`;
              })}
            </ul>`
          : ''}
      </section>
      <nav class="container case__section" aria-labelledby="h-others">
        <h2 class="mono-label" id="h-others">${t.others}</h2>
        <ul class="others" role="list">
          ${SERVICES.filter((x) => x.id !== id).map((x) => html`<li><a class="link-arrow" href="${servicePath(c.l, x.id)}">${t.items[x.id].title}${icons.arrow}</a></li>`)}
        </ul>
      </nav>
    </article>
    ${ctaBand(c)}
  `;
  return {
    path: servicePath(c.l, id),
    title: `${s.title} — Evo Dev Solutions`,
    description: `${s.lead} ${s.body[0]}`.slice(0, 300),
    alternates: alternatesFor((l) => servicePath(l, id)),
    bodyClass: 'page-service',
    body: String(body),
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: s.title,
        description: s.lead,
        serviceType: s.list.join(', '),
        provider: { '@type': 'Organization', name: 'Evo Dev Solutions', url: `${ORIGIN}/` },
        areaServed: 'Worldwide',
      },
    ],
  };
};

export const thanksPage = (c: Ctx): Page => ({
  path: thanksPath(c.l),
  title: `${plain(c.dict.thanks.title)} — Evo Dev Solutions`,
  description: c.dict.thanks.text,
  noindex: true,
  alternates: alternatesFor(thanksPath),
  bodyClass: 'page-plain',
  body: String(html`<section class="plain container"><p class="mono-label">${icons.check} 200</p><h1 class="plain__title">${emphasis(c.dict.thanks.title)}</h1>
    <p class="plain__text">${c.dict.thanks.text}</p><a class="btn btn--signal" href="${homePath(c.l)}">${c.dict.thanks.home}${icons.arrow}</a></section>`),
});

export const notFoundPage = (c: Ctx): Page => ({
  path: '/404.html',
  title: `${c.dict.notFound.title} — Evo Dev Solutions`,
  description: c.dict.notFound.text,
  noindex: true,
  bodyClass: 'page-plain',
  body: String(html`<section class="plain container"><p class="mono-label">404</p><h1 class="plain__title">${c.dict.notFound.title}</h1>
    <p class="plain__text">${c.dict.notFound.text}</p><a class="btn btn--signal" href="${homePath(c.l)}">${c.dict.notFound.home}${icons.arrow}</a></section>`),
});
