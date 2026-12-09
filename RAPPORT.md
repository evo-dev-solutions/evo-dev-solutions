# Rapport : logo officiel, site sombre aux couleurs du logo, tout sur GitHub Pages (2026-12-09, soir)

## Fait

- **Logo officiel** (transmis par la direction) : ED italique, E encre `#161C26`, D en dégradé bleu (`#3474D0` → `#1F4E91` → `#0E2A57`) traversé d'un trait courbe ; « EvoDev » encre, « Solutions » bleu, slogan entre deux filets bleus. Il remplace la version cyan et violet publiée par erreur plus tôt dans la journée. Source : `docs/brand-logo.jpg`.
  - Monogramme vectorisé avec potrace (`scripts/brand-src/mark.json`), nom et slogan en contours Montserrat ; `node scripts/brand.mjs` régénère tous les fichiers (SVG clair et sombre, favicon, avatar, icônes, monogramme du site).
  - Appliqué sur : le site (en-tête, badge du hero, pied de page, favicon, 16 images de partage), les 14 produits qui créditent le studio, le README et **l'avatar de l'organisation GitHub**.
- **Site sombre par défaut**, palette tirée du logo : surfaces encre, bleus éclaircis pour le texte, dégradé bleu pour les mots clés et les animations. Le thème clair reproduit le logo tel quel. Contrastes AA testés.
- **Plus de Netlify :** `netlify.toml` retiré du site et des 15 produits, mentions corrigées (la note de confidentialité du formulaire cite Google Forms dans les 12 langues). Tout est publié sur https://evo-dev-solutions.github.io/ (site + 15 produits) et https://chaimaaaouloul.github.io/ (Regex-For-Humans, blob-physarum).
- **CI réparée** pour ai-inside et evoos (erreurs ESLint présentes depuis la création de leur CI) ; les 15 produits sont au vert.
- **Passe finale (tout commité, tout poussé) :** dernières mentions de Netlify retirées (README et kits de lancement de DevDNA, CodeCity, EvoOS ; `netlify.toml` de blob-physarum ; dossier `.netlify` suivi par erreur ; gabarit de la « factory » qui générait encore des adresses `netlify.app`). Travail local en attente sauvegardé : branche `feat/learning-more` d'AlgoVerse poussée ; travail inachevé de pdf-editor-offline (filigranes et mots de passe, 1 test encore en échec) sur la branche `wip/watermark-protection` ; notes de la factory publiées dans le dépôt privé `evo-dev-solutions/evo-dev-factory`.
- **Vérifications :** 73 tests unitaires + 9 tests end-to-end, typecheck, lint, build ; pages en ligne contrôlées dans le navigateur (thèmes sombre et clair).

## Reste

- **Anciennes adresses `*.netlify.app` :** Netlify bloque tout déploiement jusqu'à la remise à zéro des crédits gratuits (10 déc. 2026, 08:00 UTC). Le timer `netlify-redirects.timer` posera alors des redirections 301 vers github.io et se désactivera seul (journal : `~/projects/evo/netlify-redirects/deploy.log`).

---

# Rapport : nouveau logo, refonte animée et migration GitHub Pages (2026-12-09)

## Fait

- **Nouveau logo** récupéré dans le dernier mail Gmail (« Photo from Diablo », 9 déc. 2026) : E cyan `#04ACD1`, D violet `#6E2BD0`, fond marine `#0C182E`. Copie d'origine : `docs/brand-logo.jpg`.
  - `scripts/brand.mjs` régénère tous les fichiers de marque : logos SVG (clair, sombre, wordmark, monogramme), favicon, avatar 1024 px, icônes PNG, `logo-on-dark.png`.
  - Remplacé sur : le site (en-tête, pied de page, favicon, manifeste, images de partage des 16 pages produit), les 14 produits (crédit « EvoDev Solutions » avec le nouveau monogramme, lien vers le site), le README de l'organisation GitHub, et l'**avatar de l'organisation GitHub**.
  - Charte mise à jour (`docs/CHARTE-GRAPHIQUE.md`).
- **Refonte du site** (PR #12, fusionnée) : thème marine par défaut comme le logo, accents cyan et violet, contrastes AA testés. Animations : logo qui s'assemble, aurore cyan/violet dans le hero, badge vivant, dégradé qui coule dans les mots clés, barre de progression, lueur sous le pointeur, cartes avec projecteur et bord en dégradé, boutons magnétiques avec reflet, chiffres qui défilent, titres de section qui se dessinent. Tout est coupé avec `prefers-reduced-motion`.
- **Migration GitHub Pages :**
  - https://evo-dev-solutions.github.io/ : le site et les **15 produits**, dont **EvoOS** (`/evoos/`) et **AI Inside** (`/ai-inside/`), mis en ligne aujourd'hui avec leur fiche en 12 langues.
  - https://chaimaaaouloul.github.io/Regex-For-Humans/ (construit depuis `rewrite/v2`, ancien aperçu Netlify `regex-for-humans-rosetta`).
  - https://chaimaaaouloul.github.io/blob-physarum/ (ancien `blob-physarum.netlify.app`).
  - Tous les liens `*.netlify.app` des 15 dépôts produits remplacés par github.io ; champ « Website » de chaque dépôt et de l'organisation mis à jour.
- **Vérifications :** 73 tests unitaires, typecheck, lint, build (301 pages) ; tests de chacun des 15 produits ; CI verte ; pages en ligne contrôlées dans le navigateur.

## Reste / blocages

- **Anciennes adresses Netlify : redirection programmée.** Netlify bloque les déploiements jusqu'à la remise à zéro des crédits gratuits (`next_usage_period_start` : 2026-12-10 08:00 UTC), sans paiement. Le timer systemd utilisateur `netlify-redirects.timer` lance `~/projects/evo/netlify-redirects/deploy.sh` chaque heure : il remplace les 5 anciens sites (evo-dev-solutions, evo-devdna, evo-codecity, regex-for-humans-rosetta, blob-physarum) par une redirection 301 vers leur adresse github.io, vérifie le 301, puis se désactive. Journal : `~/projects/evo/netlify-redirects/deploy.log`.
- **Formulaire de contact : réparé.** Les demandes arrivent dans un Google Form privé du compte Google du studio, avec une notification par e-mail (voir `DECISIONS.md`). Testé de bout en bout, notification Gmail reçue.
- `pdf-editor-offline` pointe déjà vers une page github.io (celle du dépôt amont) : laissé tel quel.

---

# Rapport : refonte du site du studio

Production : https://evo-dev-solutions.github.io (GitHub Pages depuis le 2026-12-06 ; l'ancienne adresse Netlify n'est plus mise à jour) · PR : https://github.com/evo-dev-solutions/evo-dev-solutions/pull/7

## Fait

- **Site agence complet** à `/`, titre « Engineering the extraordinary. » :
  - hero WebGL2 temps réel (particules en trame) ;
  - explorateur de 8 compétences avec illustrations SVG animées ;
  - index de 49 projets sur 6 plateformes, dont 7 apps publiées (6 600+ installations) ;
  - section unique pour les 13 produits open source ;
  - lab, méthode, studio ;
  - formulaire de projet en 5 étapes (Netlify Forms).
- **Portfolio :** tous les dépôts GitHub publics, les apps Google Play (« Stack Attack ») et App Store, présentés comme travaux d'Evo Dev Solutions, sans nom de personne. Chaque élément renvoie à sa source. Aucun client, chiffre ou témoignage inventé.
- **12 langues :** anglais (par défaut), français, italien, portugais du Brésil, espagnol, espagnol d'Amérique latine, arabe (RTL, hero en miroir), allemand, suédois, norvégien, japonais, chinois simplifié. Au total, 277 pages pré-rendues avec hreflang, canonical, sitemap et JSON-LD.
- **Thèmes** sombre et clair, sans flash au chargement. Images Open Graph pour le site et chaque produit.
- **Sécurité :** CSP stricte sans code inline, HSTS et en-têtes de cache. La CSP propre à chaque produit est conservée sous son chemin.
- **Détection des formulaires Netlify activée** via l'API (gratuit). Elle était désactivée (`ignore_html_forms`).
- **Tests :**
  - 70 tests unitaires : complétude des 12 langues, validation du formulaire, URL, données du portfolio ;
  - 9 tests end-to-end Playwright : chaque langue, thème, filtres, onglets, lab, formulaire, débordement à 375 px, 404 ;
  - vérification des 277 pages (`scripts/check.mjs`).
  - CI verte.
- **Docs :** README, `DECISIONS.md`, `docs/DESIGN-SYSTEM.md`.

## Performance mesurée (Lighthouse 12, préversion Netlify)

| Page              | Mobile : perf / a11y / bonnes pratiques / SEO | LCP mobile | CLS | Desktop |
| ----------------- | --------------------------------------------- | ---------- | --- | ------- |
| `/`               | 96 / 100 / 100 / 100                          | 2,0 s      | 0   | 100 ×4  |
| `/ja/`            | 97 / 100 / 100 / 100                          | 2,0 s      | 0   | 100 ×4  |
| `/ar/`            | 97 / 100 / 100 / 100                          | 2,3 s      | 0   | 100 ×4  |
| `/work/codecity/` | 99 / 100 / 100 / 100                          | 2,1 s      | 0   | 100 ×4  |

La page d'accueil pèse 40 Ko (brotli).

Correctif clé : les animations SMIL masquées continuaient à repeindre la page à 60 images/s au repos, soit environ 18 % d'un cœur. Elles sont désormais en pause hors écran. Le score mobile de l'accueil est passé de 53–70 à 96.

## Décisions

Détail dans `DECISIONS.md`. En bref :

- l'espagnol d'Amérique latine est dérivé de l'espagnol d'Espagne via une liste de mots relue ;
- les caractères CJK comptent double dans la vérification des descriptions ;
- un filtre de l'index ouvre la liste complète ;
- le hero passe sur une image fixe sans GPU matériel ;
- les illustrations SVG restent de gauche à droite en arabe.

## Reste à faire / limites

- Envoyer un vrai message par le formulaire en production pour confirmer sa réception dans Netlify. Je ne l'ai pas fait pour ne pas créer de fausse demande.
- Les chiffres du portfolio sont un instantané au 6 décembre 2026. Les rafraîchir avec `npm run scan:catalog`.
- Les traductions ont été rédigées avec soin mais pas relues par des locuteurs natifs.

## Identité visuelle (PR #8)

- **Charte :** le logo fourni (`docs/brand-logo-original.png`) est la référence. Couleurs encre `#222931` et bleu `#36618D` sur blanc, police Montserrat. Détails dans `docs/CHARTE-GRAPHIQUE.md`.
- **Logo :** redessiné en SVG (`src/public/brand/`), présent dans l'en-tête, le pied de page (logo complet avec slogan), le favicon, les icônes d'application et les images de partage.
- **Slogan :** « L'avenir à votre avantage » est le titre d'accueil dans les 12 langues ; le nom s'écrit « EvoDev Solutions ».
- **GitHub :** avatar ED, nom, description et profil de l'organisation (`evo-dev-solutions/.github`).
- **Vérifications :**
  - 73 tests unitaires, dont les contrastes de la charte dans les deux thèmes, et 9 tests end-to-end ;
  - 277 pages vérifiées ;
  - revue visuelle en clair et en sombre, desktop et mobile ;
  - console vide en production.
