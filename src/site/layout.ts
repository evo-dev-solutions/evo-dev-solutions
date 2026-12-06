// Page shell: head (SEO, hreflang, social cards, structured data), header with navigation, footer.
import { data, locales } from '../content/i18n';
import { live } from '../content/projects';
import { LINKS, ORIGIN } from '../content/studio';
import type { Locale } from '../content/types';
import type { Ctx, Page } from './context';
import { escape, html, plain, raw } from './html';
import { icons, logo } from './icons';
import { absolute, homePath, translatePath } from './urls';

const FONT_PRELOAD = ['/fonts/montserrat-latin-wght-normal.woff2'];

const langMenu = (c: Ctx, page: Page) => html`
  <details class="lang" data-lang-menu>
    <summary class="icon-btn" aria-label="${c.dict.nav.language} ${c.l.toUpperCase()}">${icons.globe}<span class="lang__code">${c.l.toUpperCase()}</span></summary>
    <ul class="lang__list" role="list">
      ${locales.map((l) => {
        const href = page.alternates?.[l] ?? homePath(l);
        return html`<li>
          <a href="${href}" hreflang="${data(l).dict.tag}" lang="${data(l).dict.tag}" ${raw(l === c.l ? 'aria-current="true"' : '')}
            ><span class="lang__name">${data(l).dict.name}</span><span class="lang__tag">${l.toUpperCase()}</span></a
          >
        </li>`;
      })}
    </ul>
  </details>
`;

const header = (c: Ctx, page: Page) => {
  const n = c.dict.nav;
  const home = homePath(c.l);
  const links: [string, string][] = [
    [`${home}#services`, n.services],
    [`${home}#work`, n.work],
    [`${home}#open-source`, n.openSource],
    [`${home}#process`, n.process],
    [`${home}#studio`, n.studio],
  ];
  return html`
    <a class="skip" href="#main">${n.skip}</a>
    <header class="site-header" data-header>
      <div class="site-header__inner">
        <a class="brand" href="${home}" aria-label="${n.home}">${logo}<span class="brand__name"><span class="brand__evo">EvoDev</span> <span class="brand__sol">Solutions</span></span></a>
        <nav class="nav" aria-label="${n.menu}" id="site-nav" data-nav>
          <ul role="list" class="nav__list">
            ${links.map(([href, label]) => html`<li><a class="nav__link" href="${href}">${label}</a></li>`)}
          </ul>
          <a class="btn btn--signal nav__cta-mobile" href="${home}#contact">${n.start}${icons.arrow}</a>
        </nav>
        <div class="site-header__tools">
          ${langMenu(c, page)}
          <button class="icon-btn" type="button" data-theme-toggle aria-label="${n.theme}">${icons.sun}${icons.moon}</button>
          <a class="btn btn--signal btn--sm site-header__cta" href="${home}#contact">${n.start}</a>
          <button class="icon-btn nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" data-nav-toggle
            data-label-open="${n.menu}" data-label-close="${n.close}" aria-label="${n.menu}">${icons.menu}${icons.close}</button>
        </div>
      </div>
    </header>
  `;
};

const footer = (c: Ctx, page: Page) => {
  const f = c.dict.footer;
  const n = c.dict.nav;
  const home = homePath(c.l);
  return html`
    <footer class="site-footer">
      <div class="container">
        <div class="lockup" aria-hidden="true">
          ${logo}
          <p class="lockup__name"><span class="brand__evo">EvoDev</span> <span class="brand__sol">Solutions</span></p>
          <p class="lockup__tagline">${plain(c.dict.hero.title).replace(/[.。]$/, '')}</p>
        </div>
        <div class="site-footer__grid">
          <div>
            <p class="site-footer__tagline">${f.tagline}</p>
            <p class="site-footer__built">${f.built} <a href="${LINKS.repo}" rel="noopener" target="_blank">${f.source}${icons.external}</a></p>
          </div>
          <nav aria-label="${n.menu}">
            <ul role="list" class="site-footer__links">
              <li><a href="${home}#services">${n.services}</a></li>
              <li><a href="${home}#work">${n.work}</a></li>
              <li><a href="${home}#open-source">${n.openSource}</a></li>
              <li><a href="${home}#lab">${n.lab}</a></li>
              <li><a href="${home}#process">${n.process}</a></li>
              <li><a href="${home}#studio">${n.studio}</a></li>
              <li><a href="${home}#contact">${n.contact}</a></li>
            </ul>
          </nav>
          <div>
            <p class="mono-label">${f.status}</p>
            <ul role="list" class="site-footer__links site-footer__links--cols">
              ${live.map((p) => html`<li><a href="/${p.slug}/${c.l === 'fr' ? '?lang=fr' : ''}">${p.name}</a></li>`)}
            </ul>
          </div>
          <div>
            <p class="mono-label">${f.languages}</p>
            <ul role="list" class="site-footer__links">
              ${locales.map(
                (l) => html`<li><a href="${page.alternates?.[l] ?? homePath(l)}" hreflang="${data(l).dict.tag}" lang="${data(l).dict.tag}">${data(l).dict.name}</a></li>`,
              )}
            </ul>
          </div>
        </div>
        <div class="site-footer__base">
          <span>© ${new Date().getFullYear()} ${f.rights}</span>
          <a href="${LINKS.github}" rel="noopener" target="_blank">${icons.github}<span>github.com/evo-dev-solutions</span></a>
        </div>
      </div>
    </footer>
  `;
};

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'EvoDev Solutions',
  url: `${ORIGIN}/`,
  logo: `${ORIGIN}/brand/avatar.png`,
  sameAs: [LINKS.github],
};

export const layout = (c: Ctx, page: Page) => {
  const t = c.dict;
  const url = absolute(page.path);
  const image = absolute(page.image ?? '/og/default.jpg');
  const alternates = page.alternates ?? {};
  const fontsFor = c.l === 'ar' ? [...FONT_PRELOAD, '/fonts/plex-arabic-400.woff2'] : FONT_PRELOAD;
  return `<!doctype html>
<html lang="${t.tag}" dir="${t.dir}" data-locale="${c.l}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>${escape(page.title)}</title>
<meta name="description" content="${escape(page.description)}" />
${page.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`}
${(Object.entries(alternates) as [Locale, string][])
  .map(([l, p]) => `<link rel="alternate" hreflang="${data(l).dict.tag}" href="${absolute(p)}" />`)
  .join('\n')}
${alternates.en ? `<link rel="alternate" hreflang="x-default" href="${absolute(alternates.en)}" />` : ''}
<meta name="theme-color" content="#1a2028" media="(prefers-color-scheme: dark)" />
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
<meta name="color-scheme" content="dark light" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="EvoDev Solutions" />
<meta property="og:title" content="${escape(page.title)}" />
<meta property="og:description" content="${escape(page.description)}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${image}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:locale" content="${t.tag.replace('-', '_')}" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />
${fontsFor.map((f) => `<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin />`).join('\n')}
<link rel="stylesheet" href="${c.assets.css}" />
<script src="${c.assets.theme}"></script>
<script type="module" src="${c.assets.js}"></script>
${[organization, ...(page.jsonLd ?? [])].map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body class="${page.bodyClass ?? ''}">
${header(c, page)}
<main id="main" tabindex="-1">
${page.body}
</main>
${footer(c, page)}
<div class="lang-suggest" data-lang-suggest role="region" aria-label="${escape(t.nav.language)}" hidden data-options="${escape(
    JSON.stringify(
      Object.fromEntries(
        locales
          .filter((l) => l !== c.l)
          .map((l) => {
            const s = data(l).dict.langSuggest;
            return [l, { ...s, tag: data(l).dict.tag, href: alternates[l] ?? homePath(l) }];
          }),
      ),
    ),
  )}"></div>
</body>
</html>
`;
};

/** Every language version of a page built by `pathFor`. */
export const alternatesFor = (pathFor: (l: Locale) => string) =>
  Object.fromEntries(locales.map((l) => [l, pathFor(l)])) as Record<Locale, string>;

export { translatePath };
