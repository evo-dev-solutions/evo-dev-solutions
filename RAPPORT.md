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
