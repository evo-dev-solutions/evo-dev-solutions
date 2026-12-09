<div align="center">

<img src="src/public/brand/logo.svg" alt="EvoDev Solutions — L’avenir à votre avantage" width="360">

# EvoDev Solutions

**L'avenir à votre avantage.** · _The future, to your advantage._

The studio website: web platforms, iOS and Android apps, desktop software, AI agents and systems tools, with every piece of work linked and verifiable. Twelve languages, one URL.

[**▶ evo-dev-solutions.github.io**](https://evo-dev-solutions.github.io/) · [GitHub organization](https://github.com/evo-dev-solutions)

[![CI](https://github.com/evo-dev-solutions/evo-dev-solutions/actions/workflows/ci.yml/badge.svg)](https://github.com/evo-dev-solutions/evo-dev-solutions/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-36618D.svg)](LICENSE)

<img src="docs/portal.jpg" alt="Home page of the EvoDev Solutions website: the slogan “The future, to your advantage” beside a drawing of a web dashboard" width="100%">

</div>

## What's on the site

- **Hero:** a real-time WebGL2 particle scene that redraws itself as each capability (web, mobile, desktop, AI, cloud, systems, automation, design).
- **Capabilities explorer:** eight services, each with a living SVG drawing and links to the shipped work that proves it.
- **Work index:** 49 projects across 6 platforms, including 7 published store apps (6,600+ installs), filterable by platform.
- **Open source:** the organization's 13 live products, each running at `/<slug>/` on this same site, with its own case page in every language.
- **Lab:** small interactive experiments that run in the page.
- **Process and studio:** how a project runs, from first call to launch.
- **Inquiry:** a five-step project brief sent to the studio's private Google Form, with spam protection and no third-party scripts.

Languages: English (default), Français, Italiano, Português (Brasil), Español, Español (Latinoamérica), العربية (RTL), Deutsch, Svenska, Norsk, 日本語 and 简体中文.

## Built with

Pre-rendered static HTML, with no framework at runtime.

- `scripts/build.ts` (TypeScript and esbuild) writes 277 pages into `dist/`.
- Hand-written WebGL2 for the hero, SVG for the illustrations, small per-feature scripts loaded on demand.
- A strict Content-Security-Policy (`script-src 'self'; style-src 'self'`, no inline code), HSTS and cache headers generated into `_headers`.
- Self-hosted fonts and images: no external requests.

```bash
npm ci
npm run dev            # build dist/ and rebuild on change
npm run serve -- dist  # serve dist/ locally (pretty URLs, 404 page)
npm run build:portal   # website only, into dist/
npm run build          # website + every live product mounted at /<slug>/, into site/ (what GitHub Pages serves)
```

Quality gates (all in CI):

```bash
npm run typecheck && npm run lint && npm run format:check
npm test               # unit: i18n completeness in 12 languages, inquiry validation, URLs, portfolio data
npm run check -- dist  # every page: one h1, lang/dir, canonical, hreflang, descriptions, alt text, links, OG images, CSP-safe markup
npm run test:e2e       # Playwright: every language, theme, filters, tabs, lab, inquiry, 375px overflow, 404
```

Data and assets:

```bash
npm run scan:catalog   # snapshot repositories and store listings into src/content/generated/catalog.json
npm run scan           # measure facts (tests, bundle sizes) of the live products
npm run og             # render Open Graph cards into src/public/og/ (after build:portal)
```

## Layout

```
src/
  content/   copy and data: i18n/<locale>.ts, services, portfolio, generated/ snapshots
  site/      page templates (layout, pages, sections/, art.ts drawings)
  client/    browser code: main.ts plus lazy hero, explorer, lab, inquiry…
  styles/    CSS layers, tokens in 01-tokens.css
  public/    fonts, icons, OG images, copied as is
scripts/     build, assemble, checks, scans, OG renderer, local server
tests/       unit/ and e2e/
```

Further reading: [brand charter](docs/CHARTE-GRAPHIQUE.md) · [design system](docs/DESIGN-SYSTEM.md) · [decisions](DECISIONS.md)

## Performance and accessibility

Lighthouse (mobile, simulated slow 4G and 4× CPU), measured on the deployed site. Details are in [RAPPORT.md](RAPPORT.md).

- Accessibility, best practices and SEO: 100.
- No layout shift (CLS 0).
- Animations pause off screen, and `prefers-reduced-motion` is honoured everywhere.

## Release policy

Changes are tested on branches by CI and merged into `main` about every two hours. The site is published to GitHub Pages at <https://evo-dev-solutions.github.io/> by [evo-dev-solutions/evo-dev-solutions.github.io](https://github.com/evo-dev-solutions/evo-dev-solutions.github.io), which always builds the studio site and every product from their `main` branches. Publish again at any time:

```bash
gh workflow run deploy.yml -R evo-dev-solutions/evo-dev-solutions.github.io
```

GitHub Pages ignores `_headers`, so the security headers listed there only apply where a host reads them. The project inquiry form posts to a private Google Form (see `DECISIONS.md`). Netlify is no longer used.

## License

[MIT](LICENSE) © EvoDev Solutions
