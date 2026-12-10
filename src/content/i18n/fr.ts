import type { Dict, ProjectCopy } from '../types';

export const dict: Dict = {
  tag: 'fr',
  dir: 'ltr',
  name: 'Français',
  meta: {
    title: 'EvoDev Solutions — L’avenir à votre avantage',
    description:
      'Studio logiciel : plateformes web, apps iOS et Android, logiciels de bureau pour Windows, macOS et Linux, agents IA et outils système. Des apps sur l’App Store et Google Play, des dizaines de projets open source.',
    workTitle: 'étude de cas',
    servicesTitle: 'services',
  },
  nav: {
    skip: 'Aller au contenu',
    work: 'Réalisations',
    services: 'Expertises',
    openSource: 'Open source',
    lab: 'Lab',
    process: 'Méthode',
    studio: 'Studio',
    contact: 'Contact',
    start: 'Lancer un projet',
    menu: 'Menu',
    close: 'Fermer',
    language: 'Langue',
    theme: 'Basculer entre thème clair et sombre',
    home: 'EvoDev Solutions, accueil',
  },
  langSuggest: { text: 'Ce site est disponible en français.', accept: 'Lire en français', dismiss: 'Ignorer' },
  hero: {
    kicker: 'Studio logiciel · web · mobile · bureau · IA',
    title: 'L’avenir à votre *avantage*.',
    subtitle:
      'Nous concevons et développons des applications web, des expériences mobiles et des produits numériques intelligents d’exception pour des entreprises ambitieuses, partout dans le monde.',
    ctaPrimary: 'Lancer un projet',
    ctaSecondary: 'Voir nos réalisations',
    figure: 'Expertise',
    stats: ['apps publiées', 'installations', 'plateformes'],
    scroll: 'Défiler',
    canvasLabel: 'Des particules dessinent les plateformes pour lesquelles nous développons : web, mobile, bureau, cloud, IA et systèmes',
  },
  proof: {
    title: 'Livré, pas promis',
    apps: 'apps publiées sur l’App Store et Google Play',
    installs: 'installations sur Google Play',
    projects: 'projets open source',
    stars: 'étoiles GitHub',
    platforms: 'plateformes : web, iOS, Android, Windows, macOS, Linux',
    note: 'Comptés à partir des fiches des stores et des dépôts publics le {date}.',
  },
  work: {
    kicker: 'Réalisations choisies',
    title: 'Toutes les plateformes, *une* exigence.',
    intro:
      'Des apps dans les stores, des logiciels de bureau, des agents IA, des outils système et des plateformes web, tous conçus et développés par le studio. Filtrez selon ce qui vous intéresse.',
    all: 'Tout',
    kinds: {
      mobile: 'Apps mobiles',
      desktop: 'Logiciels de bureau',
      ai: 'IA & agents',
      systems: 'Systèmes',
      tools: 'Outils développeur',
      web: 'Plateformes web',
    },
    platforms: {
      ios: 'iOS',
      ipados: 'iPadOS',
      android: 'Android',
      macos: 'macOS',
      windows: 'Windows',
      linux: 'Linux',
      web: 'Web',
      cli: 'Ligne de commande',
      extension: 'Extension de navigateur',
      'bare-metal': 'Bare metal',
    },
    links: { 'app-store': 'App Store', 'google-play': 'Google Play', source: 'Code source', site: 'Site web' },
    stars: 'étoiles',
    installs: 'installations',
    indexTitle: 'L’index complet',
    count: '{n} projets',
    showAll: 'Afficher les {n} projets',
    items: {
      'english-dictation': 'Écoute et orthographe : 934 leçons hors ligne, réponses tapées ou manuscrites, correction immédiate.',
      'pdf-editor':
        'Modifier, signer, fusionner, scinder, compresser et numériser des PDF entièrement sur l’appareil. Les fichiers ne quittent jamais le téléphone.',
      'nano-cv': 'Un créateur de CV hors ligne : 50 modèles, 46 langues, aperçu en direct et export PDF.',
      dictado: 'Dictées en espagnol hors ligne : écouter, écrire et vérifier chaque erreur.',
      lexicon: 'Dictée de mots en six langues, avec correction orthographique et révisions espacées.',
      mova: 'Musculation à domicile avec un coach 3D, des routines banc et haltères et un historique local.',
      mindcraft: 'Entraînement cérébral hors ligne : mémoire, concentration et logique en 360 activités.',
      mobarust: 'Une alternative gratuite à MobaXterm : SSH, SFTP, SCP, terminaux, tunnels, port série et administration à distance.',
      postly: 'Un espace de travail API local pour REST, GraphQL, SSE, WebSockets et gRPC, avec des collections versionnables dans Git.',
      klyndb: 'Un client de bases de données pour PostgreSQL, MySQL, MariaDB, SQLite et d’autres : une alternative ouverte à DBeaver.',
      'pdf-editor-offline':
        'Un éditeur PDF natif et sa ligne de commande : lire, chercher, réorganiser les pages et enregistrer des copies vérifiées.',
      'audio-capture': 'Un poste de dictée : parler, relire, corriger, puis copier ou exporter la transcription.',
      rustframe: 'Un framework pour outils de bureau local-first en TypeScript, avec SQLite embarqué et installeurs natifs.',
      rivet: 'Une plateforme CI/CD auto-hébergée, alternative moderne à Jenkins, pour des pipelines locaux et distants.',
      'storyboard-studio': 'Transforme des briefs locaux en récits structurés et en présentations PowerPoint modifiables.',
      marklight: 'Une lecture confortable du Markdown dans le terminal ou une fenêtre dédiée, avec rechargement en direct.',
      universe: 'Exécute des logiciels jamais compilés pour votre machine : traduction binaire entre x86-64, ARM64 et RISC-V.',
      droidless: 'Exécute des apps Android sans Android, en interprétant directement leur bytecode DEX.',
      rift: 'Des conteneurs Linux légers sur macOS : un seul binaire, pas de démon, pas de Docker Desktop.',
      noos: 'Un système d’exploitation en Assembleur pur : chargeur d’amorçage, pagination, système de fichiers, tâches préemptives et mode utilisateur.',
      lightclaw: 'Des missions au format téléphone pour agents de code locaux : validez le plan, puis inspectez tests, correctifs et reçus.',
      freecomputeruse:
        'Un agent de navigateur qui apprend une tâche une fois, la rejoue localement sans appel au modèle et demande avant de soumettre.',
      term_mcp_deepseek: 'Le contrôle du terminal par des agents IA via MCP, avec approbation préalable, analyse des risques et reçus signés.',
      ragify: 'Une application de chat qui ne répond qu’à partir de vos documents, et le dit quand la réponse n’y est pas.',
      'web-task-agent': 'Une recherche web étayée par des preuves, qui transforme des questions floues en dossiers de décision reprenables.',
      remotionvidcreator: 'Transforme un sujet ou un brief en vidéo explicative, rendue localement.',
      'awesome-openclaw-examples': '300 workflows d’agents exécutables, avec prompts, exemples de sorties, indicateurs et notes de sécurité.',
      explainit: 'Une extension de navigateur qui explique n’importe quel texte sélectionné d’un raccourci clavier.',
      'anthropic-web-client': 'Un client web pour Claude : conversations, réglages et une interface épurée.',
      'regex-for-humans': 'Écrivez des règles en langage courant et obtenez une regex JavaScript que vous pouvez inspecter et tester.',
      rjest: 'Une alternative à Jest propulsée par Rust, compatible avant tout avec les suites de tests JavaScript et TypeScript existantes.',
      rusdox: 'Génère des DOCX modifiables et les PDF correspondants à partir de données structurées ou de modèles Word, sans Office.',
      pyffmpegcore: 'Une automatisation FFmpeg sûre et explicable pour Python, Node.js et la CI, avec des sorties vérifiées.',
      rustdroid: 'Transforme un build Android en rapport de lancement inspectable avant les tests d’interface.',
      growthlab: 'Compare pages d’atterrissage, idées de contenu et expériences d’onboarding avec des vérifications locales.',
      metra: 'Lit, écrit et valide les métadonnées des fichiers JPEG, TIFF, PNG, WebP, RAW et audio.',
      docsmaker: 'Convertit une documentation Markdown en site HTML statique.',
      'text-to-powerpoint': 'Génère des présentations PowerPoint à partir de texte structuré et de modèles.',
      audiodictations: 'Une application web d’entraînement à la dictée, avec niveaux et suivi des progrès.',
      'school-management': 'Un système de gestion scolaire : élèves, classes, personnel et administration.',
      ecommerce: 'Une plateforme e-commerce : catalogue, panier, commandes et back-office.',
      'echarts-react': 'Des composants React qui simplifient la visualisation de données avec ECharts.',
      'reselect-for-react': 'Un composant de sélection flexible et élégant pour React.',
    },
    featured: {
      'pdf-editor':
        'Un produit, tous les écrans : la même boîte à outils PDF hors ligne sur iPhone, iPad, Mac et Android, plus un éditeur de bureau natif et une ligne de commande.',
      mobarust:
        'Des performances natives pour les administrateurs système : sessions, transferts de fichiers et tunnels dans une seule app pour Windows, macOS et Linux.',
      'english-dictation':
        '5 001 phrases enregistrées qui fonctionnent sans connexion, sur iOS et Android, avec reconnaissance de l’écriture manuscrite.',
      lightclaw:
        'Des agents de code que l’on supervise depuis un téléphone : chaque mission se termine par des tests, un correctif et un reçu vérifiable.',
    },
  },
  openSource: {
    kicker: 'Open source',
    title: 'Treize produits, *en ligne* sur ce site.',
    intro:
      'Des produits interactifs développés en open source par le studio, chacun avec son code public, des tests en intégration continue et une politique de sécurité stricte. Ouvrez-les en un clic.',
    kinds: { tools: 'Outils développeur', systems: 'Systèmes & simulations', learning: 'Apprentissage interactif' },
    openDemo: 'Ouvrir le produit',
    source: 'Code source',
    caseStudy: 'Étude de cas',
    nature: 'Produit du studio · open source',
    demoLanguages: 'Disponible en anglais et en français',
    soonTitle: 'À l’atelier',
    soonText: 'Pas encore en ligne. Ils apparaîtront ici dès qu’ils seront prêts à l’emploi.',
    soonLabel: 'En cours',
    stats: '{tests} tests automatisés · {lines} lignes de TypeScript strict · {zero} sans aucune dépendance à l’exécution',
  },
  caseStudy: {
    back: 'Toutes les réalisations',
    problem: 'Le problème',
    approach: 'L’approche',
    features: 'Fonctionnalités clés',
    challenges: 'Défis techniques',
    architecture: 'Architecture',
    facts: 'Faits vérifiés',
    factsNote: 'Mesurés à partir du dépôt ; aucun chiffre de cette page n’est saisi à la main.',
    stack: 'Technologies',
    next: 'Projet suivant',
    previous: 'Projet précédent',
    unitTests: 'tests unitaires',
    e2eTests: 'tests de bout en bout',
    jsGzip: 'Ko de JavaScript compressé',
    runtimeDeps: 'dépendances à l’exécution',
    none: 'aucune',
    lines: 'lignes de TypeScript',
    commits: 'commits',
    ctaTitle: 'Un produit en tête ?',
    ctaText: 'Nous apportons le même soin aux projets clients. Dites-nous ce que vous voulez construire.',
    features_: {
      webgl2: 'WebGL2',
      canvas2d: 'Canvas 2D',
      svg: 'SVG',
      workers: 'Web Workers',
      'github-api': 'API REST GitHub',
      'local-storage': 'Web Storage',
      indexeddb: 'IndexedDB',
      'web-audio': 'Web Audio',
      'pointer-events': 'Souris et tactile',
      keyboard: 'Contrôle au clavier',
      'animation-loop': 'Boucle d’animation',
      clipboard: 'API Presse-papiers',
      'file-api': 'Export de fichiers',
    },
  },
  services: {
    kicker: 'Expertises',
    title: 'Si ça tourne sur un écran, *on le construit*.',
    intro:
      'Huit domaines d’expertise, une seule exigence d’ingénierie. Choisissez un domaine pour voir ce qu’il couvre et les réalisations qui le prouvent.',
    proof: 'Livré',
    proofNone: 'Disponible sur demande.',
    learnMore: 'En savoir plus sur cette expertise',
    outcomes: 'Ce que vous obtenez',
    pageCta: 'Parler de votre projet',
    others: 'Autres expertises',
    items: {
      web: {
        title: 'Plateformes web & SaaS',
        lead: 'Applications web, plateformes SaaS et logiciels métier qui restent rapides et maintenables à mesure qu’ils grandissent.',
        list: ['Applications web sur mesure', 'Plateformes SaaS', 'E-commerce et systèmes métier', 'MVP et produits de startup'],
        body: [
          'Nous construisons des produits web typés de bout en bout, testés dans un vrai navigateur, livrés avec des en-têtes de sécurité stricts et mesurés face à des budgets de performance.',
          'Pour une startup, c’est un MVP qui peut devenir le produit au lieu d’être jeté. Pour une entreprise établie, c’est un logiciel que votre équipe pourra faire évoluer pendant des années.',
        ],
        outcomes: [
          'Une architecture pensée pour les trois prochaines années, pas pour la prochaine démo',
          'Tests automatisés et intégration continue dès la première semaine',
          'Une documentation et un code que votre équipe peut reprendre',
        ],
      },
      mobile: {
        title: 'Apps iOS & Android',
        lead: 'Des apps pour iPhone, iPad et téléphones Android, publiées dans les stores et conçues pour fonctionner même sans connexion.',
        list: ['Apps iOS et iPadOS', 'Apps Android', 'Produits mobiles hors ligne d’abord', 'Publication et gestion des versions'],
        body: [
          'Le mobile est conçu comme une expérience à part entière : gestes tactiles, zone du pouce, états hors ligne, zones sûres et animations économes en batterie.',
          'Nos propres apps sont en ligne sur l’App Store et Google Play : publication, revues, fiches des stores et mises à jour font partie du travail, pas d’une réflexion après coup.',
        ],
        outcomes: [
          'Un choix de plateformes argumenté à partir de vos contraintes',
          'Des interfaces pensées pour le tactile, des gestes aux panneaux',
          'Des builds, fiches et un processus de publication prêts pour les stores',
        ],
      },
      desktop: {
        title: 'Logiciels de bureau',
        lead: 'Des applications de bureau natives pour Windows, macOS et Linux : rapides au démarrage, légères en mémoire, sûres avec les fichiers locaux.',
        list: [
          'Apps de bureau multiplateformes',
          'Performances natives avec Rust',
          'Outils locaux et hors ligne',
          'Installeurs et mises à jour automatiques',
        ],
        body: [
          'Nous développons des logiciels de bureau avec Rust et des toolkits modernes comme Tauri et egui : petits installeurs, démarrage instantané et une fraction de la mémoire d’une app Electron typique.',
          'Les fichiers restent sur la machine sauf décision contraire de l’utilisateur, avec des permissions explicites pour tout ce qui touche au réseau.',
        ],
        outcomes: [
          'Une base de code livrée sur Windows, macOS et Linux',
          'Des installeurs signés et un mécanisme de mise à jour',
          'Des données locales traitées de façon sûre et prévisible',
        ],
      },
      ai: {
        title: 'Agents IA & automatisation',
        lead: 'Modèles de langage, agents et automatisation intégrés là où ils suppriment du vrai travail, en gardant l’humain aux commandes.',
        list: [
          'Intégration de l’IA dans des produits existants',
          'Agents et automatisation de workflows',
          'Recherche dans vos documents (RAG)',
          'Serveurs MCP et intégrations d’outils',
        ],
        body: [
          'Nous intégrons l’IA là où elle aide de façon mesurable : rédiger, classer, extraire, assister. Les plans sont validés avant l’exécution, et chaque action laisse une trace vérifiable.',
          'Les coûts sont plafonnés, les clés restent sur le serveur, les réponses s’appuient sur vos données et chaque fonctionnalité a une solution de repli quand le modèle se trompe ou n’est pas disponible.',
        ],
        outcomes: [
          'Des cas d’usage classés par valeur et par risque',
          'Étapes d’approbation et pistes d’audit intégrées',
          'Qualité des réponses évaluée avant le lancement',
        ],
      },
      cloud: {
        title: 'Backend, cloud & DevOps',
        lead: 'APIs, systèmes backend, pipelines et infrastructure dimensionnés pour votre trafic et votre budget réels.',
        list: ['Développement d’APIs et de backends', 'Architecture cloud', 'Pipelines CI/CD et conteneurs', 'Modernisation de l’existant'],
        body: [
          'Nous concevons des APIs autour de votre métier, modélisons explicitement les pannes (délais, nouvelles tentatives, files d’attente) et testons les comportements qui comptent, pas seulement le cas idéal.',
          'Chaque déploiement doit être ennuyeux : automatisé, reproductible et réversible, avec des environnements de prévisualisation et une supervision dès le premier jour.',
        ],
        outcomes: [
          'Des APIs documentées et versionnées',
          'Des pipelines automatisés de build, de test et de déploiement',
          'Un plan de migration qui n’arrête jamais l’activité',
        ],
      },
      systems: {
        title: 'Systèmes & performance',
        lead: 'De l’ingénierie bas niveau quand elle compte : runtimes, émulateurs, conteneurs, compilateurs et code qui doit être rapide.',
        list: [
          'Ingénierie Rust et Zig',
          'Runtimes, émulation et virtualisation',
          'Optimisation des performances',
          'Travail au niveau du système d’exploitation',
        ],
        body: [
          'Nous avons écrit des traducteurs binaires, un runtime Android, un moteur de conteneurs et un système d’exploitation en Assembleur. Cette profondeur se retrouve dans les produits du quotidien sous forme de vitesse et de fiabilité.',
          'Quand un produit est lent, nous mesurons d’abord, puis corrigeons le vrai goulot d’étranglement, jusqu’à l’organisation mémoire et aux appels système si nécessaire.',
        ],
        outcomes: [
          'Profilage avant toute réécriture',
          'Des modules natifs là où ils sont rentables',
          'Des gains de performance mesurés et reproductibles',
        ],
      },
      automation: {
        title: 'Outils développeur & automatisation',
        lead: 'Outils en ligne de commande, chaînes documentaires et outillage interne qui transforment un travail répétitif en une seule commande fiable.',
        list: [
          'Outils internes et CLI',
          'Génération de documents (DOCX, PDF, PPTX)',
          'Chaînes de traitement médias et données',
          'Outillage de tests et de CI',
        ],
        body: [
          'Un bon outil explique ce qu’il va faire avant de le faire et laisse des preuves après. Les nôtres prévisualisent leur plan, vérifient leur résultat et conservent un reçu.',
          'Nous automatisons le travail que votre équipe répète chaque semaine : rapports, documents, traitement des médias, publications, contrôles.',
        ],
        outcomes: [
          'Des heures de travail manuel remplacées par une commande',
          'Des résultats vérifiables, pas des scripts silencieux',
          'Des outils que votre équipe peut lancer et étendre',
        ],
      },
      design: {
        title: 'Design produit & 3D',
        lead: 'Design UI/UX, design systems et expériences 3D temps réel ou interactives qui expliquent autant qu’elles impressionnent.',
        list: ['Design UI/UX', 'Design systems', 'Expériences 3D et interactives', 'Visualisation de données'],
        body: [
          'Nous concevons des interfaces qui rendent les choses complexes compréhensibles, puis nous les développons nous-mêmes : rien ne se perd entre la maquette et le produit.',
          'Pour l’interactif et la 3D, nous écrivons le rendu quand c’est important (WebGL2, Canvas, SVG), avec des solutions de repli et le respect du mouvement réduit.',
        ],
        outcomes: [
          'Un design system avec tokens, composants et états',
          'Des prototypes testés avant d’être développés',
          'Des expériences interactives qui restent rapides sur des appareils ordinaires',
        ],
      },
    },
  },
  lab: {
    kicker: 'Le Lab',
    title: 'Petites expériences, *vraie* ingénierie.',
    intro:
      'Des expériences qui fonctionnent, écrites pour ce site en TypeScript pur. Chacune ne se charge que lorsque vous la lancez et se met en pause quand elle quitte l’écran.',
    run: 'Lancer',
    pause: 'Pause',
    resume: 'Reprendre',
    reset: 'Réinitialiser',
    loading: 'Chargement…',
    unsupported: 'Cette expérience a besoin d’un canvas, que votre navigateur n’a pas fourni.',
    more: 'Envie du grand lab ? Treize produits complets sont en ligne sur ce site.',
    items: {
      flow: {
        title: 'Champ de flux',
        text: 'Des milliers de particules suivent un champ vectoriel construit à partir de bruit superposé.',
        hint: 'Bougez ou touchez pour remuer le champ.',
      },
      cloth: {
        title: 'Tissu de Verlet',
        text: 'Un tissu de masses ponctuelles et de contraintes, intégré par pas de Verlet.',
        hint: 'Glissez pour tirer, double-cliquez ou appuyez longuement pour couper.',
      },
      path: {
        title: 'Recherche de chemin A*',
        text: 'L’algorithme A* trouve le plus court chemin autour des murs que vous dessinez.',
        hint: 'Dessinez des murs et regardez la recherche s’adapter.',
      },
      flock: {
        title: 'Nuée',
        text: 'Des boids suivent trois règles locales : séparation, alignement et cohésion.',
        hint: 'Déplacez le pointeur pour attirer la nuée.',
      },
    },
  },
  process: {
    kicker: 'Notre méthode',
    title: 'Huit étapes, *aucune* surprise.',
    intro:
      'Une méthode pensée pour éliminer les risques tôt, vous tenir informé et livrer un logiciel qui continue de fonctionner après le lancement.',
    steps: [
      {
        title: 'Découverte & besoins',
        value: 'Nous apprenons votre métier, vos utilisateurs et vos contraintes avant de parler technologie.',
        deliverables: 'Objectifs, utilisateurs, contraintes, critères de succès',
      },
      {
        title: 'Stratégie produit',
        value: 'Nous décidons quoi construire d’abord, quoi laisser de côté et comment nous saurons que ça marche.',
        deliverables: 'Périmètre, feuille de route, priorités',
      },
      {
        title: 'Design UX / UI',
        value: 'Parcours et interfaces sont conçus et testés avant que le code ne les rende coûteux à changer.',
        deliverables: 'Parcours, prototypes, design system',
      },
      {
        title: 'Architecture logicielle',
        value: 'Nous choisissons l’architecture la plus simple qui répond aux vrais besoins, et nous consignons les décisions.',
        deliverables: 'Architecture, modèle de données, registre des décisions',
      },
      {
        title: 'Développement',
        value: 'Des itérations courtes, un logiciel qui fonctionne chaque semaine et un lien de prévisualisation pour chaque changement.',
        deliverables: 'Des fonctionnalités par incréments prêts pour la production',
      },
      {
        title: 'Tests & qualité',
        value: 'Tests automatisés dans un vrai navigateur, contrôles d’accessibilité et de performance à chaque changement.',
        deliverables: 'Suites de tests, audits, corrections',
      },
      {
        title: 'Déploiement',
        value: 'Des mises en production automatisées et réversibles, avec en-têtes de sécurité et supervision dès le premier jour.',
        deliverables: 'Pipelines, environnements, lancement',
      },
      {
        title: 'Maintenance & évolution',
        value: 'Nous gardons le produit en bonne santé et le faisons évoluer avec ce que vos utilisateurs nous apprennent.',
        deliverables: 'Mises à jour, mesures, nouvelles itérations',
      },
    ],
  },
  studio: {
    kicker: 'Le studio',
    title: 'Un studio, *toutes* les plateformes.',
    intro:
      'EvoDev Solutions conçoit, développe et livre des logiciels pour le web, les téléphones, les ordinateurs et les serveurs. Stratégie, design, ingénierie et mise en production restent sous le même toit : rien ne se perd entre les étapes.',
    partner:
      'Nous travaillons en partenaire technique : nous questionnons le brief, expliquons les compromis en langage clair et restons responsables après le lancement. Clients bienvenus dans le monde entier, en télétravail, en français ou en anglais.',
    principlesTitle: 'Notre façon de construire',
    principles: [
      ['Natif là où ça compte', 'Rust et Zig pour les parties qui doivent être rapides et légères ; le bon toolkit pour chaque plateforme.'],
      ['Local et confidentiel', 'Nos apps fonctionnent hors ligne et gardent les fichiers sur l’appareil, sauf décision contraire de l’utilisateur.'],
      ['Testé avant d’être annoncé', 'Tests unitaires et de bout en bout en intégration continue ; des résultats reproductibles.'],
      ['Sécurisé par défaut', 'Politiques de sécurité strictes, étapes d’approbation pour les actions de l’IA, secrets gardés sur le serveur.'],
      ['Accessible', 'Clavier, lecteurs d’écran et mouvement réduit font partie de la définition du « terminé ».'],
      ['Multilingue', 'Des produits disponibles dans jusqu’à 46 langues ; ce site en douze.'],
    ],
    ecosystemTitle: 'L’écosystème technologique',
    ecosystemIntro:
      'Les technologies utilisées dans les réalisations ci-dessus, avec le nombre de projets qui les emploient. Sélectionnez-en une pour voir où.',
    ecosystemHint: 'Sélectionnez une technologie',
    usedIn: 'Utilisée dans {n} projets',
    categories: {
      languages: 'Langages',
      apps: 'Bureau & mobile',
      web: 'Web & graphisme',
      ai: 'IA & données',
      infra: 'Infrastructure & systèmes',
      quality: 'Qualité & livraison',
    },
  },
  contact: {
    kicker: 'Lancer un projet',
    title: 'Dites-nous ce que vous voulez *construire*.',
    intro: 'Cinq étapes courtes. Comptez environ deux minutes, et vous recevrez une réponse personnelle, pas une séquence automatique.',
    stepLabels: ['Projet', 'Objectifs', 'Périmètre', 'Budget & délais', 'Contact'],
    stepOf: 'Étape {n} sur {total}',
    typeQuestion: 'De quel type de projet s’agit-il ?',
    types: {
      web: 'Application web',
      saas: 'Plateforme SaaS',
      mobile: 'App mobile',
      ai: 'IA ou automatisation',
      desktop: 'App de bureau',
      backend: 'API ou backend',
      modernization: 'Modernisation',
      experience: 'Expérience 3D ou interactive',
      other: 'Autre chose',
    },
    goalsQuestion: 'Que doit-il apporter à votre activité ?',
    goalsPlaceholder: 'Par exemple : remplacer des tableurs par un portail client pour traiter les commandes le jour même.',
    platformsQuestion: 'Quelles plateformes ?',
    platforms: {
      web: 'Web',
      ios: 'iOS',
      android: 'Android',
      windows: 'Windows',
      macos: 'macOS',
      linux: 'Linux',
      api: 'API uniquement',
      unsure: 'Pas encore sûr',
    },
    featuresQuestion: 'Quelles fonctionnalités comptent ?',
    features: {
      accounts: 'Comptes utilisateurs',
      payments: 'Paiements',
      dashboard: 'Tableaux de bord & analyses',
      ai: 'Fonctionnalités IA',
      integrations: 'Intégrations & APIs',
      admin: 'Back-office d’administration',
      realtime: 'Collaboration en temps réel',
      offline: 'Mode hors ligne',
      i18n: 'Plusieurs langues',
    },
    featuresOther: 'Autre chose qu’il doit faire ?',
    budgetQuestion: 'Quel budget envisagez-vous ?',
    budgetNote: 'En euros ou l’équivalent dans votre devise. Cela nous aide seulement à proposer le bon périmètre.',
    budgets: { b1: 'Moins de 10 k', b2: '10 k – 25 k', b3: '25 k – 50 k', b4: '50 k – 100 k', b5: 'Plus de 100 k', undecided: 'Pas encore décidé' },
    timelineQuestion: 'Quand aimeriez-vous lancer ?',
    timelines: { asap: 'D’ici un mois', q1: 'Dans 1 à 3 mois', q2: 'Dans 3 à 6 mois', later: 'Dans plus de 6 mois', flexible: 'Flexible' },
    name: 'Votre nom',
    email: 'E-mail',
    company: 'Entreprise',
    country: 'Pays',
    details: 'Autre chose à savoir ?',
    detailsPlaceholder: 'Liens, systèmes existants, contraintes, échéances…',
    optional: 'facultatif',
    consent: 'J’accepte qu’EvoDev Solutions conserve ces informations pour répondre à ma demande.',
    privacy: 'Envoyé en HTTPS via Google Forms. Utilisé uniquement pour vous répondre, jamais partagé ni vendu.',
    back: 'Retour',
    next: 'Continuer',
    review: 'Vérifier',
    submit: 'Envoyer la demande',
    sending: 'Envoi…',
    summary: 'Votre demande',
    edit: 'Modifier',
    successTitle: 'Demande reçue.',
    successText: 'Merci. Vous recevrez une réponse personnelle de l’ingénieur, pas une séquence automatique.',
    errorTitle: 'La demande n’a pas pu être envoyée.',
    errorText: 'Rien n’est perdu : vos réponses sont toujours là. Réessayez dans un instant.',
    retry: 'Réessayer',
    required: 'Veuillez remplir ce champ.',
    invalidEmail: 'Veuillez saisir une adresse e-mail valide.',
    chooseOne: 'Veuillez choisir au moins une option.',
    tooFast: 'C’était très rapide. Vérifiez vos réponses, puis renvoyez.',
    honeypot: 'Laissez ce champ vide',
  },
  footer: {
    tagline: 'Studio logiciel pour le web, le mobile, le bureau et l’IA, au service de clients du monde entier.',
    built: 'Ce site est sa propre étude de cas : TypeScript strict, WebGL2 écrit à la main, sans framework ni dépendance à l’exécution.',
    source: 'Lire son code source',
    languages: 'Langues',
    rights: 'EvoDev Solutions. Projets open source sous leurs propres licences.',
    status: 'Produits open source',
  },
  thanks: {
    title: 'Demande reçue.',
    text: 'Merci. Vous recevrez une réponse personnelle du studio, pas une séquence automatique.',
    home: 'Retour à l’accueil',
  },
  notFound: { title: 'Cette page n’existe pas.', text: 'Le lien est peut-être ancien, ou la page a été déplacée.', home: 'Retour à l’accueil' },
};

export const projects: Record<string, ProjectCopy> = {
  codecity: {
    summary: '',
    problem:
      'Une arborescence dit ce que contient un dépôt, pas sa forme : où est le poids, quels recoins sont profonds, sur quels fichiers tout le reste s’appuie.',
    approach:
      'CodeCity lit un dépôt public avec trois requêtes à l’API GitHub, le dispose en treemap carrée imbriquée et rend chaque fichier comme une instance d’un même cube en WebGL2.',
    features: [
      'Les dossiers deviennent des quartiers, les fichiers des tours, la hauteur suit la taille sur une échelle logarithmique',
      'Couleur par langage, rôle ou profondeur ; skyline ou carte à plat',
      'Sélectionnez un fichier pour tracer ses imports locaux en arcs lumineux animés',
      'URLs partageables et export PNG en un clic',
    ],
    challenges: [
      'Des milliers de bâtiments en un seul appel de dessin instancié, avec des fenêtres éclairées procédurales qui ne scintillent pas',
      'La sélection sans relecture GPU : tests rayon / boîte englobante sur le CPU à partir de la disposition',
    ],
    architecture: ['API REST GitHub', 'Modèle d’arbre', 'Treemap carrée', 'Buffers d’instances', 'Rendu WebGL2'],
  },
  devdna: {
    summary: '',
    problem:
      'Un profil GitHub est une liste de dépôts. Il dit peu de choses sur la façon dont quelqu’un construit, ce qu’il privilégie et comment cela a évolué.',
    approach:
      'DevDNA fait au plus sept requêtes à l’API publique par profil, les analyse avec des fonctions pures testées et dessine tout en SVG, réutilisé pour la page et les exports.',
    features: [
      'Une double hélice avec une paire de bases par dépôt original',
      'Un archétype construit à partir de huit traits, chacun avec sa règle exacte et sa valeur mesurée',
      'Un studio de cartes : quatre thèmes, deux formats, export PNG ou SVG',
      'Requêtes mises en cache une heure pour respecter les limites de l’API',
    ],
    challenges: [
      'Animer l’hélice sur place pour que le survol et le focus clavier survivent à chaque image',
      'Des exports autonomes : avatars intégrés, SVG dessiné sur un canvas, puis enregistré en PNG',
    ],
    architecture: ['API REST GitHub', 'Analyse pure', 'Générateurs SVG', 'Hélice animée', 'Export PNG / SVG'],
  },
  systemlab: {
    summary: '',
    problem:
      'Les compromis des systèmes distribués s’expliquent souvent avec des schémas statiques. Caches, réplicas et files d’attente ne prennent sens qu’en les voyant sous charge et en panne.',
    approach:
      'Un moteur à événements discrets, déterministe, tourne dans un Web Worker. Chaque composant est un petit modèle de file d’attente, et les requêtes circulent en particules le long des fils que vous dessinez.',
    features: [
      'Glissez clients, répartiteurs de charge, services, caches, files et bases de données sur un canvas',
      'Un trafic jusqu’à 20 000 requêtes par seconde, avec latences p50, p95 et p99',
      'Coupez n’importe quel composant et observez basculement, promotion et mise à l’échelle',
      'Six scénarios guidés avec des objectifs mesurables et des solutions de référence',
    ],
    challenges: [
      'Une simulation déterministe gardée hors du thread principal, pour une interface fluide',
      'Des scénarios testés : la CI vérifie que chacun démarre cassé et que sa solution atteint l’objectif',
    ],
    architecture: ['Éditeur de schéma', 'Web Worker', 'Moteur d’événements', 'Modèles de files', 'Métriques en direct'],
  },
  agentoffice: {
    summary: '',
    problem:
      'Comment une équipe logicielle livre vraiment, de la planification à la revue, aux tests et à la mise en production, est difficile à imaginer depuis un backlog.',
    approach:
      'Un moteur déterministe avance minute simulée par minute pendant que cinq rôles planifient, développent, relisent, testent et publient dans un bureau virtuel.',
    features: [
      'Un kanban du backlog au terminé, avec des boucles de reprise pour les retours de revue et les bugs',
      'Glissez une story sur un développeur pour la lui assigner',
      'Rejouez un projet terminé minute par minute, avec temps de cycle et taux d’occupation',
      'En option : Claude réécrit les messages des agents avec votre propre clé Anthropic',
    ],
    challenges: [
      'Des exécutions reproductibles : l’aléa vit dans l’état, donc les mêmes réglages rejouent le même projet',
      'Appeler un fournisseur d’IA depuis le navigateur en sécurité : la clé reste en mémoire et les appels sont plafonnés',
    ],
    architecture: ['Brief & réglages', 'Moteur à ticks', 'Comportements des agents', 'Kanban & chronologie', 'Rejeu'],
  },
  evoos: {
    summary: '',
    problem:
      'On utilise un système d’exploitation tous les jours sans le voir fonctionner : fenêtres, fichiers, terminal et programmes restent une boîte noire.',
    approach:
      'Un environnement de bureau reconstruit dans un onglet, avec un disque virtuel persistant, une vraie grammaire de terminal et un exécuteur JavaScript isolé, en open source.',
    features: [
      'Fenêtres déplaçables et redimensionnables, navigation au clavier',
      'Un disque virtuel dans IndexedDB qui survit au rechargement, export et import JSON',
      'Un terminal avec tubes, redirections, jokers, historique et complétion',
      'Un éditeur qui exécute du JavaScript dans un worker isolé, arrêté après 3 secondes',
    ],
    challenges: [
      'Exécuter le code de l’utilisateur sans risque : un worker sans accès réseau et une limite de temps stricte',
      'Un analyseur de commandes qui gère guillemets, tubes et redirections comme un shell POSIX',
    ],
    architecture: ['Gestionnaire de fenêtres', 'Système de fichiers virtuel', 'Terminal et commandes', 'Applications', 'Worker isolé'],
  },
  'ai-inside': {
    summary: '',
    problem: 'On explique les modèles de langage par des métaphores. Jetons, attention et tirage restent invisibles derrière une boîte de dialogue.',
    approach:
      'Un petit transformer écrit de zéro en TypeScript tourne dans le navigateur et montre chaque étape de son calcul, des octets jusqu’au jeton suivant.',
    features: [
      'Une tokenisation BPE qui restitue tout texte, emoji compris',
      'Les plongements de jeton et de position, dimension par dimension',
      'Une matrice d’attention causale pour chaque couche et chaque tête',
      'Les probabilités du jeton suivant, avec température, top-k et top-p',
    ],
    challenges: [
      'Le calcul tensoriel sans bibliothèque : produit matriciel, softmax, normalisation et GELU sur des tableaux typés',
      'Rester honnête : les poids viennent d’une graine fixe, ne sont pas entraînés, et la page le dit',
    ],
    architecture: ['Tokeniseur', 'Plongements', 'Couches d’attention', 'Tirage', 'Trace et vues'],
  },
  netvision: {
    summary: '',
    problem:
      'Charger une page web fait intervenir DNS, TCP, TLS et HTTP sur une douzaine de machines, et presque personne ne l’a jamais vu se produire.',
    approach:
      'Un modèle réseau pédagogique anime chaque paquet sur son vrai chemin, avec une explication en langage clair et un inspecteur de paquets à chaque étape.',
    features: [
      'Une carte du réseau, de l’ordinateur à la hiérarchie DNS, à la dorsale et au répartiteur de charge',
      'DNS, la poignée de main TCP, TLS 1.3 et HTTP, paquet par paquet',
      'Une cascade de la durée de chaque phase',
      'Cassez-le : coupez des liens, ajoutez des pertes Wi-Fi, bloquez un port, ajoutez un proxy',
    ],
    challenges: [
      'Recalculer les routes quand un lien est coupé et modéliser les retransmissions en cas de perte',
      'Des ordres de grandeur réalistes sans prétendre être une mesure en direct',
    ],
    architecture: ['Scénario', 'Topologie & routage', 'Étapes de protocole', 'Animation des paquets', 'Inspecteur'],
  },
  'computer-inside': {
    summary: '',
    problem:
      'On explique les processeurs avec des schémas-blocs. Lecture, décodage et exécution restent abstraits tant qu’on ne peut pas les parcourir soi-même.',
    approach:
      'Un processeur 8 bits inventé avec son propre jeu d’instructions, un assembleur à deux passes et un débogueur qui annule exactement n’importe quelle instruction.',
    features: [
      'Assemblez des programmes avec étiquettes, commentaires et directives',
      'Avancez pas à pas dans la lecture, le décodage et l’exécution, avec registres, drapeaux et mémoire',
      'Revenez en arrière jusqu’à 5 000 pas d’historique',
      'Des défis vérifiés dans un budget de pas',
    ],
    challenges: [
      'Une annulation exacte : chaque pas renvoie une trace et un enregistrement d’annulation couvrant mémoire, sortie et entrée',
      '27 opcodes et six formats d’opérandes, avec des erreurs d’assemblage numérotées par ligne',
    ],
    architecture: ['Assembleur', 'Jeu d’instructions', 'Lecture · décodage · exécution', 'Journal mémoire', 'Débogueur'],
  },
  'earth-timeline': {
    summary: '',
    problem:
      'L’histoire est souvent enseignée comme des listes de dates, sans idée de l’endroit et du moment des événements les uns par rapport aux autres.',
    approach:
      'Quarante-huit événements bilingues sur un globe orthographique dessiné en canvas, avec une échelle de temps qui donne plus de place aux siècles récents qu’au passé lointain.',
    features: [
      'Un curseur de 10 000 av. J.-C. à aujourd’hui, ou lecture automatique',
      'Faites tourner le globe ou utilisez les flèches ; les événements sélectionnés pivotent vers vous',
      'Filtrez par thème et cherchez en anglais ou en français',
      'Partagez une vue : l’année et l’événement sont dans l’URL',
    ],
    challenges: [
      'Projection orthographique, rotation au glisser et détection des clics écrites à la main',
      'Une échelle de temps par morceaux qui garde 12 000 ans lisibles sur un seul curseur',
    ],
    architecture: ['Jeu d’événements', 'Échelle de temps', 'Projection', 'Globe canvas', 'État dans l’URL'],
  },
  'physics-universe': {
    summary: '',
    problem: 'Les formules de physique s’apprennent sur papier et sont rarement comparées à ce que fait réellement une simulation.',
    approach:
      'Quatre expériences intégrées avec une méthode de Runge–Kutta d’ordre quatre, mesurées en direct et comparées aux formules des manuels.',
    features: [
      'Projectile, pendule, ressort et collisions',
      'Réglez vitesse, angle, gravité et frottement de l’air',
      'Valeurs mesurées à côté des valeurs théoriques',
      'Des relevés d’énergie pour voir ce qui se conserve',
    ],
    challenges: [
      'Une numérique stable avec un intégrateur RK4 et des impulsions de collision',
      'Périodes et portées mesurées à partir de la simulation elle-même',
    ],
    architecture: ['Paramètres', 'Intégrateur RK4', 'Modèles physiques', 'Mesures', 'Canvas'],
  },
  'git-universe': {
    summary: '',
    problem: 'Git s’apprend par des commandes dont l’effet sur le graphe des commits reste invisible.',
    approach: 'Un modèle pur des commits sous forme de graphe, avec les branches et HEAD comme pointeurs, redessiné en SVG après chaque commande.',
    features: [
      'Commit, branch et switch, y compris un HEAD détaché',
      'Merge : avance rapide, commit de fusion ou marqueurs de conflit',
      'Rebase, avec de nouveaux hashes pour les commits rejoués',
      'Reset, revert et un reflog de chaque mouvement',
    ],
    challenges: [
      'Chaque commande est une fonction pure de l’état du dépôt, ce qui la rend facile à tester',
      'Disposer le graphe des commits pour que les branches restent lisibles',
    ],
    architecture: ['Commandes', 'Modèle pur', 'Graphe des commits', 'Disposition SVG', 'Reflog'],
  },
  'sql-xray': {
    summary: '',
    problem: 'Les développeurs écrivent des requêtes sans voir ce que la base de données en fait : index et plans ressemblent à de la magie.',
    approach:
      'Un petit moteur pédagogique avec un tokenizer, un parseur, un planificateur et un exécuteur qui compte les lignes entrant et sortant de chaque étape.',
    features: [
      'Tokens, plan et étapes pour chaque requête',
      'Activez un index et comparez les lignes lues',
      'Des exemples qui montrent filtrage, tri et limites',
      'Résultats calculés sur une table d’exemple',
    ],
    challenges: [
      'Une chaîne complète des tokens à l’exécution, assez petite pour être expliquée',
      'Rendre visible le coût d’un parcours complet face à une recherche par index',
    ],
    architecture: ['Tokenizer', 'Parseur', 'Planificateur', 'Exécuteur', 'Compteurs d’étapes'],
  },
  trafficlab: {
    summary: '',
    problem: 'On débat de l’intérêt des feux adaptatifs face aux minuteurs fixes, sans les mesurer.',
    approach:
      'Une simulation déterministe d’une ville en grille où les voitures prennent le plus court chemin, et deux stratégies de feux comparées sur la même demande.',
    features: [
      'Lancez, avancez pas à pas et réinitialisez la ville',
      'Minuteurs fixes ou feux adaptés aux files d’attente',
      'Une demande de calme à chargée',
      'Les deux stratégies comparées sur 1 500 pas',
    ],
    challenges: [
      'Des comparaisons équitables : la même demande déterministe pour les deux stratégies',
      'Des pas de simulation purs, testés indépendamment du dessin',
    ],
    architecture: ['Grille & demande', 'Plus courts chemins', 'Stratégie de feux', 'Pas de simulation', 'Mesures'],
  },
  'web-xray': {
    summary: '',
    problem:
      'Les problèmes de qualité d’une page, comme les scripts bloquants, les niveaux de titres sautés ou les champs sans libellé, se cachent dans le code source.',
    approach:
      'Des fonctions d’analyse pures sur n’importe quel document, analysé avec DOMParser : rien ne s’exécute et rien ne quitte le navigateur.',
    features: [
      'Structure : éléments, profondeur, images, scripts, formulaires et taille',
      'Le plan des titres, avec les niveaux sautés comptés',
      'Des conseils triés par importance',
      'Deux pages d’exemple pour commencer',
    ],
    challenges: [
      'Analyser du HTML non fiable en sécurité : pas de scripts, pas de réseau',
      'Transformer un rapport brut en conseils ordonnés et actionnables',
    ],
    architecture: ['HTML collé', 'DOMParser', 'Analyse', 'Conseils', 'Rapport'],
  },
  algoverse: {
    summary: '',
    problem: 'Les algorithmes sont enseignés avec des images statiques, alors que leur comportement n’apparaît qu’en parcourant chaque étape.',
    approach:
      'Chaque algorithme enregistre des instantanés pendant son exécution ; l’interface les rejoue en avant et en arrière, avec une explication à chaque étape.',
    features: [
      'Six algorithmes de tri, recherche linéaire et dichotomique',
      'Parcours en largeur, en profondeur et Dijkstra sur une grille avec murs et coûts',
      'Lecture, pause et pas en avant ou en arrière à trois vitesses',
      'Des jeux de données déterministes et reproductibles',
    ],
    challenges: [
      'Enregistrer des traces pour pouvoir revenir exactement en arrière',
      'Une même boucle de recherche partagée par trois algorithmes de graphe',
    ],
    architecture: ['Données déterministes', 'Algorithme', 'Trace d’instantanés', 'Lecture', 'Explication'],
  },
};

/** Summaries of the projects that are not live yet (French comes from projects.json). */
export const soon: Record<string, string> = { evoos: '', 'ai-inside': '' };
