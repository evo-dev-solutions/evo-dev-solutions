# Design system

Design rules behind the Evo Dev Solutions website. All tokens live in [`src/styles/01-tokens.css`](../src/styles/01-tokens.css); components read tokens and never raw values.

## Idea

An engineering drawing that comes alive. Graphite paper, hairline grids, figure numbers ("FIG. 01"), mono labels, and one luminous signal colour for whatever is live, selected or moving. In the light theme the same drawing is printed on drafting paper.

## Colour

| Token                        | Dark (default)                | Light                         | Use                                        |
| ---------------------------- | ----------------------------- | ----------------------------- | ------------------------------------------ |
| `--bg` / `--bg-2` / `--bg-3` | `#0b0c0e` `#111215` `#18191d` | `#f3f1ea` `#ebe8df` `#e2ded3` | page, raised surfaces, wells               |
| `--ink`                      | `#edebe6`                     | `#121316`                     | headings and body                          |
| `--ink-2`, `--ink-3`         | `#a8a7a1` `#8b8a85`           | `#4a4a47` `#62615c`           | secondary text, labels (all ≥ 4.5:1 on bg) |
| `--line`, `--line-2`         | ink at 10% / 20%              | ink at 12% / 24%              | hairlines, borders, grid                   |
| `--signal`                   | `#7cf0d2`                     | `#0a7864`                     | the one accent: live, selected, focus, CTA |
| `--on-signal`                | `#052019`                     | `#ffffff`                     | text on signal fills                       |
| `--warm`, `--danger`         | `#ffb86b` `#ff8f80`           | `#9a5200` `#b3261e`           | rare: warnings and form errors             |

Rules:

- One accent. If two things compete for `--signal`, one of them is wrong.
- Every text pair meets WCAG AA. Lighthouse accessibility is 100 on the home and case pages in both directions.
- The theme follows the system until the visitor chooses. The choice is stored and applied before first paint (`theme.ts`, a tiny blocking script), so there's no flash.

## Typography

- **Hanken Grotesk** (sans) for everything readable. **Instrument Serif italic** for one emphasised word per headline (`*word*` in the copy becomes `<em>`). **JetBrains Mono** for labels, figures and code.
- Arabic falls back to **IBM Plex Sans Arabic** (self-hosted). Japanese and Chinese use the system CJK fonts (PingFang, Hiragino, Noto Sans CJK, YaHei) rather than multi-megabyte web fonts.
- Fluid type scale: `--step--2` … `--step-4`, plus `--step-hero`. All values are `clamp()`, so there are no breakpoint jumps.
- Display headings: tight leading (`0.94`) and negative tracking (`-0.045em`). Mono labels: uppercase, `+0.14em` tracking.
- CJK headlines get a narrower measure and `word-break: auto-phrase`, so lines break between phrases, not inside words.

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

## Hero

WebGL2 particles in a halftone treatment. They assemble into the glyph of each capability, while the figure label tracks the product's corner on screen. The scene halves its particle count if the first frames are slow, caps the pixel ratio on phones, and pauses off screen or in a background tab. It falls back to a drawn still without WebGL2 or with a software GPU.
