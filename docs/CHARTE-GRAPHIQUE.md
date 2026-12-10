# Charte graphique EvoDev Solutions

Le logo est la source de toute l'identité : ses deux couleurs, sa typographie et son slogan s'appliquent au site web, à l'organisation GitHub, aux images de partage et à tout nouveau support.

![Logo EvoDev Solutions](brand-logo.jpg)

> **Logo officiel (transmis le 9 décembre 2026 par la direction).** Il remplace le monogramme droit encre et bleu (`brand-logo-original.png`) et la version cyan et violet publiée brièvement le même jour par erreur.

## 1. Le logo

### Composition

- **Monogramme ED :** en italique. Un E en encre `#161C26` et un D en dégradé bleu (`#3474D0` en haut, `#1F4E91`, `#0E2A57` en bas), traversé par un trait courbe qui le sépare du E. Tracé vectoriel : `scripts/brand-src/mark.json` (vectorisé depuis le logo avec potrace). Le D n'a pas de fût : sa barre haute et sa barre basse rejoignent un arc.
- **Nom :** « EvoDev » en encre, « Solutions » en bleu `#1F4E91`, en Montserrat Bold.
- **Slogan :** « L'avenir à votre avantage », en Montserrat Medium espacé, encadré de deux filets bleus.

### Fichiers de référence (`src/public/brand/`)

Les fichiers SVG sont redessinés en vecteurs à partir du logo fourni : mêmes proportions, couleurs et police. Ils servent de référence pour toute reproduction.

| Fichier                                                                 | Usage                                                       |
| ----------------------------------------------------------------------- | ----------------------------------------------------------- |
| `logo.svg`                                                              | Logo complet (monogramme, nom, slogan) sur fond clair       |
| `logo-on-dark.svg`                                                      | Logo complet sur fond sombre                                |
| `avatar.svg` / `avatar.png`                                             | Avatar carré 1024 px, fond blanc (GitHub, réseaux, JSON-LD) |
| `icon-192.png`, `icon-512.png`, `/apple-touch-icon.png`, `/favicon.svg` | Icônes d'application et de navigateur                       |

### Versions de couleur

- **Fond clair (version principale, celle du logo) :** E et « EvoDev » en encre `#161C26`, D en dégradé bleu, « Solutions » et filets en bleu `#1F4E91`.
- **Fond sombre (thème par défaut du site) :** fond encre `#10151D`, E et « EvoDev » en blanc cassé `#F2F5F9`, bleus éclaircis (D `#9CC2F7` → `#6FA3F0` → `#3474D0`, « Solutions » `#6FA3F0`) pour garder le contraste.
- **Monochrome** (gravure, tampon, fax) : tout en encre, ou tout en blanc.
- Tous les fichiers sont générés par `node scripts/brand.mjs` (SVG, favicon, icônes PNG, monogramme du site).

### Zone de protection et taille minimale

- Laisser autour du logo un espace libre au moins égal à la hauteur d'une barre du E, soit 1/6 de la hauteur du monogramme.
- Taille minimale : monogramme de 16 px de haut à l'écran (favicon) ; logo avec nom de 24 px de haut ; logo complet avec slogan de 120 px de large.

### À ne pas faire

- Changer les couleurs, inverser le E et le D, ajouter un dégradé, une ombre ou un contour au logo.
- Déformer, incliner ou recomposer le monogramme.
- Écrire le nom dans une autre police, ou l'écrire « Evo Dev ».
- Placer le logo sur une photo chargée ou sur un fond qui ne respecte pas les contrastes ci-dessous.

## 2. Nom et slogan

- **Nom :** **EvoDev Solutions**, en un mot pour « EvoDev », comme dans le logo. Les adresses techniques gardent `evo-dev-solutions` (GitHub, GitHub Pages).
- **Slogan officiel :** **L'avenir à votre avantage.** Il est traduit dans chaque langue du site, avec le même mot mis en bleu :

| Langue                  | Slogan                             |
| ----------------------- | ---------------------------------- |
| Français                | L'avenir à votre **avantage**.     |
| English                 | The future, to your **advantage**. |
| Italiano                | Il futuro a tuo **vantaggio**.     |
| Português (Brasil)      | O futuro a seu **favor**.          |
| Español / Latinoamérica | El futuro a tu **favor**.          |
| العربية                 | المستقبل **لصالحك**.               |
| Deutsch                 | Die Zukunft zu Ihrem **Vorteil**.  |
| Svenska                 | Framtiden till din **fördel**.     |
| Norsk                   | Fremtiden til din **fordel**.      |
| 日本語                  | 未来を、あなたの**味方**に。       |
| 简体中文                | 让未来成为你的**优势**。           |

Le slogan sert de grand titre en tête de la page d'accueil et apparaît sous le logo dans le pied de page de chaque langue.

## 3. Couleurs

### Couleurs du logo

| Nom                | Hex       | RVB           | Rôle                                                 |
| ------------------ | --------- | ------------- | ---------------------------------------------------- |
| **Encre EvoDev**   | `#222931` | 34, 41, 49    | Texte principal, E du logo, surfaces du thème sombre |
| **Bleu Solutions** | `#36618D` | 54, 97, 141   | Accent, D du logo, liens, boutons principaux         |
| **Blanc**          | `#FFFFFF` | 255, 255, 255 | Fond principal                                       |

### Nuances dérivées

Elles sont calculées à partir des deux couleurs du logo, sur la même teinte.

| Bleu | Hex       | Usage                                   | Encre | Hex       | Usage                    |
| ---- | --------- | --------------------------------------- | ----- | --------- | ------------------------ |
| 50   | `#EEF3F9` | fonds teintés                           | 50    | `#F5F7F9` | fond secondaire clair    |
| 100  | `#DCE6F2` |                                         | 100   | `#EBEFF3` | fond tertiaire clair     |
| 200  | `#B8CDE5` | survol sur fond sombre                  | 300   | `#A3ABB5` | texte tertiaire (sombre) |
| 300  | `#8FB0D6` | accent et « Solutions » sur fond sombre | 400   | `#6B7480` | traits d'illustration    |
| 500  | `#4675A8` | survol des boutons (sombre)             | 500   | `#5C6571` | texte tertiaire (clair)  |
| 600  | `#36618D` | **couleur du logo**                     | 600   | `#4A5360` | texte secondaire (clair) |
| 700  | `#2B4E72` | survol des boutons (clair)              | 700   | `#222931` | **couleur du logo**      |
| 900  | `#17283A` | texte sur Bleu 300                      | 800   | `#1A2028` | fond du thème sombre     |

Couleurs fonctionnelles, réservées aux messages : avertissement `#9A5200` (clair) ou `#F2B46B` (sombre) ; erreur `#B3261E` (clair) ou `#FF9A8C` (sombre).

### Thèmes du site

| Rôle             | Thème clair (version principale) | Thème sombre           |
| ---------------- | -------------------------------- | ---------------------- |
| Fond             | `#FFFFFF`                        | `#1A2028`              |
| Fond secondaire  | `#F5F7F9`                        | `#222931`              |
| Texte            | `#222931`                        | `#F5F7F9`              |
| Texte secondaire | `#4A5360`                        | `#C9CED4`              |
| Accent           | `#36618D`                        | `#8FB0D6`              |
| Bouton principal | `#36618D`, texte blanc           | `#36618D`, texte blanc |

Le site suit le réglage clair ou sombre de l'appareil, et le visiteur peut changer de thème.

### Contrastes (WCAG AA ≥ 4,5:1, vérifiés par `tests/unit/brand.test.ts`)

| Paire                                   | Ratio                              |
| --------------------------------------- | ---------------------------------- |
| Encre `#222931` sur blanc               | 14,69:1                            |
| Bleu `#36618D` sur blanc                | 6,46:1                             |
| Blanc sur Bleu `#36618D` (boutons)      | 6,46:1                             |
| Texte tertiaire `#5C6571` sur `#EBEFF3` | 5,11:1                             |
| Bleu 300 `#8FB0D6` sur `#1A2028`        | 7,30:1                             |
| Bleu `#36618D` sur encre `#222931`      | 2,27:1, **interdit pour du texte** |

### Règle d'usage

Une seule couleur d'accent. Le bleu signale ce qui compte : le mot clé d'un titre, un lien, l'action principale, l'élément actif. Le reste est en encre et en gris.

## 4. Typographie

| Police                             | Usage                                                                                                   | Fichiers                                   |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| **Montserrat** (variable, 100–900) | Police du logo, utilisée pour tout le texte : titres en 700, texte courant en 400, interface en 500–600 | `montserrat-latin(-ext)-wght-normal.woff2` |
| **JetBrains Mono**                 | Étiquettes techniques, numéros de figure, code                                                          | `jetbrains-mono-latin.woff2`               |
| **IBM Plex Sans Arabic**           | Texte arabe                                                                                             | `plex-arabic-400/600.woff2`                |
| Polices système CJK                | Japonais et chinois (Hiragino, Yu Gothic, PingFang, Noto Sans CJK, YaHei)                               | aucun fichier : polices du système         |

Toutes les polices sont hébergées par le site, sous licence SIL OFL (voir `/fonts/LICENSES.txt`).

- **Titres :** Montserrat Bold, interlettrage −0,03 em, interligne 1,02.
- **Mot clé d'un titre :** même police et même graisse, en bleu, comme « Solutions » dans le logo. Dans le contenu, on l'écrit entre astérisques : `*mot*`.
- **Texte courant :** Montserrat Regular, interligne 1,6.
- **Étiquettes :** JetBrains Mono, en capitales, interlettrage +0,14 em.

## 5. Formes, illustrations et mouvement

- **Formes :** les angles droits et les arcs pleins du monogramme. Rayons d'angle discrets (2, 4 ou 8 px) et filets de 1 px.
- **Illustrations :** dessins SVG au trait (encre et gris) dont un seul élément est en bleu, le signal. Ils sont générés dans `src/site/art.ts` et colorés par le thème. On évite les photos d'illustration et les images génériques.
- **Hero 3D :** particules en trame en encre et bleu, qui dessinent tour à tour chaque compétence.
- **Mouvement :** apparitions douces (640 ms, courbe expo), animations en pause hors écran, et respect de `prefers-reduced-motion`.

## 6. Ton

Précis, factuel, confiant, sans superlatifs creux. Les chiffres sont vérifiables et chaque projet cité renvoie à sa source. On vouvoie en français, en allemand et en japonais ; on tutoie dans les langues où c'est l'usage du web (italien, espagnol, langues scandinaves, chinois).

## 7. Où la charte est appliquée

- **Site :** les variables CSS de `src/styles/01-tokens.css` (`--brand-ink`, `--brand-blue`, thèmes), le logo de l'en-tête (`src/site/icons.ts`) et le logo complet du pied de page.
- **Images de partage :** `scripts/og.mjs` génère `src/public/og/*.jpg` aux couleurs de la charte.
- **GitHub :** l'avatar de l'organisation (`avatar.png`) et le profil (`evo-dev-solutions/.github`).
- **Navigateur :** favicon, icône Apple, manifeste (`theme_color` `#222931`).

## Règle d'or : un logo net, fidèle à l'image fournie

L'image fournie (`docs/brand-logo-validated-2026-12-09.jpg`) ne fait que 1080 px de large et est un JPEG : agrandie, elle devient floue. Le logo est donc reconstruit en vectoriel, net à toutes les tailles, en suivant l'image au pixel près :

- **Monogramme ED** : tracé de l'image avec potrace (`scripts/brand-src/trace.py`). Le E est un E italique simple et plein, entièrement noir : trois barres reliées à une tige, sans fente, avec l'inclinaison et la taille de celui du logo fourni (dessiné dans `trace.py`). Le D et le trait courbe ont chacun leur dégradé bleu.
- **« EvoDev Solutions » et le slogan** : composés en Montserrat, la police du logo, calés sur la taille et la position de l'image (`scripts/brand-src/text.py`).
- `node scripts/brand.mjs` régénère tous les fichiers de `src/public/brand/` : SVG (clair, sombre, plaque blanche), PNG, icônes, avatar, favicon.
- Le site affiche le logo sur une plaque blanche (`logo-plate.svg`, `mark-plate.svg`), comme fourni, dans les deux thèmes.
