# Design system

Design rules behind the EvoDev Solutions website. All tokens live in [`src/styles/01-tokens.css`](../src/styles/01-tokens.css); components read tokens and never raw values.

## Idea

The brand charter ([CHARTE-GRAPHIQUE.md](CHARTE-GRAPHIQUE.md)) is the source: the logo's ink `#222931` and blue `#36618D` on white, Montserrat, and the slogan "L'avenir à votre avantage". This page describes how the site applies it. One accent colour (the logo blue) marks what matters: a headline's key word, links, the main action, the active item.

## Colour

| Token                        | Light (logo setting)          | Dark                          | Use                                  |
| ---------------------------- | ----------------------------- | ----------------------------- | ------------------------------------ |
| `--bg` / `--bg-2` / `--bg-3` | `#ffffff` `#f5f7f9` `#ebeff3` | `#1a2028` `#222931` `#2a323c` | page, raised surfaces, wells         |
| `--ink`                      | `#222931`                     | `#f5f7f9`                     | headings and body                    |
| `--ink-2`, `--ink-3`         | `#4a5360` `#5c6571`           | `#c9ced4` `#a3abb5`           | secondary text, labels (all ≥ 4.5:1) |
| `--signal`                   | `#36618d`                     | `#8fb0d6` (Blue 300)          | accent text, focus, logo D           |
| `--brand-blue`               | `#36618d`                     | `#36618d`                     | primary button fill, with white text |
| `--warm`, `--danger`         | `#9a5200` `#b3261e`           | `#f2b46b` `#ff9a8c`           | rare: warnings and form errors       |

Rules:

- The logo blue on ink is 2.27:1. On dark surfaces, accent text uses Blue 300 instead, and filled buttons keep the logo blue with white text.
- `tests/unit/brand.test.ts` checks that the logo colours are exact and that every text pair meets WCAG AA in both themes.
- The theme follows the system until the visitor chooses. The choice is stored and applied before first paint (`theme.ts`), so there's no flash.

## Typography

- **Montserrat** (the logo's typeface, variable 100–900) for all text: headings 700, body 400, interface 500–600. **JetBrains Mono** for labels, figures and code.
- Emphasis follows the logo: the key word of a headline (`*word*` in the copy) keeps the same face and weight, in the accent blue, like "Solutions".
- Arabic uses **IBM Plex Sans Arabic** (self-hosted). Japanese and Chinese use the system CJK fonts rather than multi-megabyte web fonts.
- Fluid type scale `--step--2` … `--step-4` plus `--step-hero`, all `clamp()`. Display: leading `1.02`, tracking `-0.03em`. Mono labels: uppercase, `+0.14em` tracking.
- CJK headlines get a narrower measure and `word-break: auto-phrase`.

## Space, grid and shape

- 4 px base: `--space-3xs` (4) to `--space-3xl` (112). Section rhythm is `--section` (fluid 80–144 px).
- 12-column grid inside `--container` (1440 px), with fluid `--gutter`.
- Radii are small (2 / 4 / 8 px): instruments, not bubbles. Borders are hairlines (`--hairline`).
- Breakpoints for reference: 600, 900, 1200, 1600 px.

## Motion

- Easing: `--ease-out` (expo-like) for arrivals and `--ease-in-out` for loops. Durations: 140 / 260 / 640 / 1100 ms.
- Elements with `.reveal` arrive once on scroll (`.is-in`), staggered by at most 280 ms.
- Illustrations animate only while on screen. CSS animations are gated on `[data-shown]`. SMIL is paused with `pauseAnimations()`, because `display: none` doesn't stop it.
- `prefers-reduced-motion: reduce` stops all loops, renders the hero as one still frame and removes the moving SMIL packets.

## Illustrations

- Hand-written SVG in [`src/site/art.ts`](../src/site/art.ts), one drawing per capability (web, mobile, desktop, AI, cloud, systems, automation, design) plus per-service and per-product drawings.
- A shared vocabulary of classes: `.ln` (structure), `.ln2` (emphasis), `.sig` (signal path), `.soft` (fills), `.fsig` (signal dots), `.anim` (moving parts only), `.pulse`, `.fl1–3` (float). The theme colours them through CSS ([`55-art.css`](../src/styles/55-art.css)), so one drawing serves both themes.
- Drawings are always left-to-right, Arabic included, because they depict code, URLs and devices.
- They are `aria-hidden`: the translated text next to each drawing (figure label, card copy) carries the meaning.

## Components

- **Buttons:** `.btn--signal` (signal fill) for the one main action per view, and `.btn--ghost` (hairline) for the rest. Focus ring: 2 px `--signal`, offset 3 px.
- **Chips** (filters) are toggle buttons with `aria-pressed`, and show counts in mono.
- **Cards** (work index): platform glyph, name, one line, stack tags, then the link. The whole card is the link target, and the text stays selectable.
- **Explorer** (capabilities): WAI-ARIA tabs (arrow keys, Home/End). Vertical on desktop, horizontal scroller on phones.
- **Inquiry:** a five-step form with a progress rail, per-step validation and errors linked with `aria-describedby`. It also works without JavaScript as one long form.

## Logo

The header shows the ED monogram (inline SVG, `src/site/icons.ts`) with the name set in live Montserrat: "EvoDev" in ink, "Solutions" in the accent. The footer shows the full lockup, with the slogan in the page's language between two blue rules. Logo files live in `src/public/brand/`.

## Hero

The slogan is the headline. WebGL2 particles in a halftone treatment, in ink and blue. They assemble into the glyph of each capability, while the figure label tracks the product's corner on screen. The scene halves its particle count if the first frames are slow, caps the pixel ratio on phones, and pauses off screen or in a background tab. It falls back to a drawn still without WebGL2 or with a software GPU.
