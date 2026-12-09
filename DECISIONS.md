# Decisions

Choices made while redesigning the studio website (branch `feat/portfolio-redesign`), with the reason for each.

## Brand (logo and charter)

- **The provided logo is the source of the identity** ([docs/CHARTE-GRAPHIQUE.md](docs/CHARTE-GRAPHIQUE.md)): ink `#222931` and blue `#36618D`, sampled from the logo, on white, in Montserrat. The logo was supplied as a raster, so it was redrawn as vector SVGs: monogram geometry measured, wordmark from Montserrat's own outlines. The original is kept in `docs/brand-logo-original.png`.
- **The name is written "EvoDev Solutions"**, as in the logo. Technical addresses keep `evo-dev-solutions`.
- **The slogan "L'avenir à votre avantage" replaces the old headline** in all 12 languages. Each version follows the address form already used on the site in that language (votre, Ihrem, tu, tuo, din, 你).
- **Montserrat replaces Hanken Grotesk and Instrument Serif.** Emphasis is now the logo blue in the same face, like "Solutions", instead of a serif italic.
- **Dark theme kept**, built from the logo ink. The logo blue is too dark on ink for text (2.27:1), so dark-theme accents use Blue 300 `#8FB0D6`, while filled buttons keep the exact logo blue with white text.
- **The site still follows the system theme.** The light theme is the logo's own setting and the version used for share images.

## Content and claims

- **Every work item is real and linked.** The portfolio covers three sources, all presented as EvoDev Solutions work: the 13 live open-source products of the `evo-dev-solutions` organization, the public repositories of the studio's lead engineer on GitHub, and the published mobile apps (Google Play developer "Stack Attack", App Store developer id6826295588). As the brief asked, no person is named. Each item links to its repository, store listing or live demo, and a unit test fails if a link is missing or not HTTPS.
- **No invented clients, testimonials or business metrics.** Figures on the site come from public sources and are rounded down: 7 store apps, 6,600+ installs (6,630 counted), 49 projects, 572 GitHub stars, 6 platforms. Snapshot data lives in `src/content/generated/`: `node scripts/scan-catalog.mjs` refreshes the repositories and store listings, and `npm run scan` refreshes the measured facts (tests, bundle sizes) of the live products.
- **The organization's 13 products share one section** ("Open source"), as asked, rather than repeating them in the main work index.
- **Fewer screenshots, more drawn illustrations.** Capabilities, services and case pages use hand-written SVG drawings (`src/site/art.ts`) that animate only on screen. Screenshots remain only where they prove a shipped product (store apps, live demos).

## Languages

- **12 languages:** English (default, at `/`), French, Italian, Brazilian Portuguese, Spanish (Spain), Latin American Spanish, Arabic (RTL), German, Swedish, Norwegian (Bokmål), Japanese and Simplified Chinese, each under `/<code>/`.
- **Folder codes vs language tags:** folders use short codes (`pt`, `no`, `zh`, `es-419`); `lang` and `hreflang` use exact BCP 47 tags (`pt-BR`, `nb`, `zh-Hans`, `es-419`). A test checks the tags are valid and unique.
- **Latin American Spanish is derived from Spain's Spanish** through a reviewed word list (ordenador→computadora, móvil→celular, vídeo→video, coste→costo…) plus hand-written overrides for tone ("Platiquemos de tu proyecto"). This keeps the two in sync without maintaining two full copies.
- **Product names, code and SVG labels are not translated.** SVG drawings are forced left-to-right (`.art { direction: ltr }`) so Arabic pages don't mirror code and URLs.
- **The Arabic hero is mirrored:** the 3D figure and its label move to the left.
- **Japanese and Chinese headings** use `word-break: auto-phrase` with `overflow-wrap: anywhere` as a safety net, after a long katakana word overflowed a 375px phone.
- **The description check weights CJK characters double** (`scripts/check.mjs`): a 25-character Japanese description says as much as a 50-character English one.

## Behaviour

- **Work filters open the whole index.** The index starts collapsed; choosing any filter (including "All") shows every matching item, so a filtered view is never silently truncated.
- **The WebGL hero gives way to a still** when WebGL2 is missing, when motion is reduced (one frame), or when the GPU is a software rasteriser (SwiftShader, llvmpipe). Without a GPU the particle scene would cost a full CPU core; the drawn still costs nothing.
- **SMIL animations are paused off screen.** `display: none` doesn't stop a SMIL timeline: hidden packets kept the home page repainting at 60 fps while idle (~18% of a core). `syncSmil()` pauses every drawing that is off screen, in an inactive tab or under reduced motion. The exported hero stills (`/art/hero-*.svg`) carry no SMIL at all.
- **`content-visibility: auto`** on below-the-fold home sections (about 3,000 elements), with `contain-intrinsic-size: auto` so the scrollbar stays put.

## Engineering

- **No framework.** Pages are pre-rendered by `scripts/build.ts` (TypeScript, esbuild) into static HTML: 277 pages in 12 languages. Client code is split per feature and loaded when needed.
- **Strict CSP with no exceptions:** `script-src 'self'; style-src 'self'`, no inline scripts or styles. Dynamic values go through CSSOM (`style.setProperty`), which the CSP allows. `scripts/check.mjs` fails the build on any inline `style=` or inline script.
- **Inquiry form:** Netlify Forms (`project-inquiry`), five steps, honeypot plus a timing check, validated in `inquiry-logic.ts` (unit-tested). Form detection had to be turned on for the site (it was off: `ignore_html_forms`). It's free.
- **Open Graph images** are rendered by `scripts/og.mjs` (Playwright) from the site's own fonts and drawings, committed in `src/public/og/`, and checked to exist for every page that references one.
- **Release policy unchanged:** branch, then pull request, then a Netlify preview (`--alias test-portal`); production only after merge to `main`.

## Impeccable design pass (December 2026)

- **The pass runs on the Impeccable design skill** (impeccable.style), at the user's request. The brand charter wins wherever the two disagree: Montserrat, the logo colours and the JetBrains Mono labels stay, even though the detector calls Montserrat overused.
- **No label above a heading.** Impeccable treats a small label above a heading as a ban that no brief earns back, and the charter defines the label style without asking for that position. Removed:
  - the section labels above the seven home-page headings and the chip above the hero title;
  - the "01 · …" labels above case-study and service titles; a case study keeps its category, now under the title;
  - the "200" and "404" codes above the thank-you and not-found titles.
    The labels stay where they carry information: figure numbers, process steps, experiment numbers, product categories and tech stacks.
- **Numbers only where the order means something.** The 01–13 numbers on product cards and the 01–04 numbers on the selected work are gone. The capability tabs keep theirs, because each matches its "FIG." drawing.
- **The open-source stats line is a sentence, not a label.** It stays in monospace for the figures but drops the capitals, which made 90 characters hard to read.
- **Smaller fixes:**
  - Arabic, Japanese and Chinese labels lose the +0.14em tracking meant for Latin capitals;
  - the footer slogan gets 1.3 line height;
  - paragraphs use `text-wrap: pretty`;
  - the back link looks like a link;
  - the pipeline's travelling dot uses a ring instead of a blurred glow.
- **Kept on purpose:** the 0.06em tracking of the logo slogan in the footer lockup, which reproduces the logo.
- **Result:** the detector found 13 to 21 issues per home page; it now reports only those two brand choices, on every page checked in English, French, Japanese, Chinese and Arabic, at 1440 × 900 and 390 × 844.

## Hosting moves to GitHub Pages (6 December 2026)

- **Why:** the owner asked to stop using Netlify. Its free credits ran out on 6 December, so production stayed on an old build for hours.
- **How it works now:** <https://evo-dev-solutions.github.io/> is served by GitHub Pages from the repository `evo-dev-solutions/evo-dev-solutions.github.io`.
  - Its workflow checks out this repository on `main` and runs `npm run build`, which clones and builds every live product from its own `main`.
  - It then runs `scripts/check.mjs site` and publishes the result.
  - It runs on demand, on every push to that repository, and every two hours.
  - Nothing unmerged can reach production.
- **Origin:** `ORIGIN` now defaults to the GitHub Pages address, so canonical links, the sitemap and the device frames name it.
- **Lost in the move:** GitHub Pages does not read `_headers`, so the Content-Security-Policy and other headers are not sent there. Netlify Forms does not exist there either.
- **Inquiry form:** posting it to GitHub Pages fails, and the page says to try again. It needs a destination chosen by the owner, because it means publishing a contact address or opening an account with a form service. Until then, the old Netlify site still serves a working copy of the form.
- **The Netlify site is left in place**, not deleted, so old links keep working.

## 2026-12-09 — Nouveau logo et refonte animée

- **Logo :** le nouveau logo est celui du dernier mail Gmail (« Photo from Diablo », 9 déc. 2026, 15:31) : E cyan `#04ACD1`, D violet `#6E2BD0`, fond marine `#0C182E`. Le mail « Nouv logo » du 7 déc. (ED bleu nuit en italique, fond blanc) est plus ancien : il n'est pas retenu. La géométrie du monogramme est la même qu'avant, seules les couleurs changent ; `scripts/brand.mjs` régénère tous les fichiers.
- **Thème par défaut sombre (marine)**, comme le logo, au lieu de suivre le thème du système. Le thème clair reste au choix.
- **Couleurs de texte :** cyan relevé `#2FC4E6` en accent sur marine, violet `#6E2BD0` en accent sur blanc ; boutons principaux cyan avec texte marine (6,6:1). Contrastes AA vérifiés par `tests/unit/brand.test.ts`.
- **Animations** (`src/styles/92-flair.css`, `flair()` dans `main.ts`) : logo qui s'assemble, aurore cyan/violet dans le hero, dégradé qui coule dans les mots clés, barre de progression, lueur du pointeur, cartes avec projecteur et bord en dégradé, boutons magnétiques, chiffres qui défilent. Toutes coupées par `prefers-reduced-motion`.
- **Formulaire de contact (2026-12-09) :** Netlify Forms n'existe pas sur GitHub Pages. Les demandes partent maintenant vers un Google Form privé créé dans le compte Google déjà connecté du studio (« EvoDev Solutions - Project inquiries (website) », 2 champs : e-mail de réponse et brief complet). Aucune adresse publiée, aucun nouveau compte, notifications e-mail activées. Google Forms ne renvoie pas d'en-têtes CORS : l'envoi se fait en `no-cors` et seule une panne réseau affiche l'état « réessayer ». Testé de bout en bout (une réponse de test marquée « TEST » est dans le formulaire).

## 2026-12-09 (soir) — Logo officiel

- **Le logo cyan et violet était une erreur.** Le logo officiel, transmis par la direction, est l'ED italique : E encre, D en dégradé bleu traversé d'un trait courbe, « EvoDev » encre, « Solutions » bleu, slogan entre deux filets bleus (`docs/brand-logo.jpg`).
- **Vectorisation :** le monogramme est tracé depuis l'image avec potrace (deux calques : encre et bleu, ×3), le dégradé est reconstitué en SVG. Le nom et le slogan reprennent les contours Montserrat déjà dessinés pour la charte.
- **Site :** sombre par défaut, couleurs tirées du logo (surfaces encre, bleus éclaircis pour le texte) ; le thème clair reproduit le logo tel quel. Boutons principaux : blanc sur `#2A63B8` (5,9:1).
