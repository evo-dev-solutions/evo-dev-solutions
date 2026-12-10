// Articles for prospective clients: each one explains what the client gains, in plain words. No prices are published;
// they are discussed with the client. Written in English and French; other languages link to the English version.
import type { Locale } from './types';

export type ArticleLang = 'en' | 'fr';
export type Domain = 'web' | 'mobile' | 'business' | 'strategy' | 'trust';

export interface Block {
  h: string;
  p: string[];
  list?: string[];
}
export interface Copy {
  title: string;
  excerpt: string;
  lead: string;
  blocks: Block[];
  gains: string[];
}
export interface Article {
  slug: string;
  domain: Domain;
  minutes: number;
  date: string;
  en: Copy;
  fr: Copy;
}

/** French readers get French articles; every other language reads the English ones. */
export const articleLang = (l: Locale): ArticleLang => (l === 'fr' ? 'fr' : 'en');

export const UI = {
  en: {
    nav: 'Articles',
    kicker: 'Articles',
    title: 'Ideas that help your business *grow*',
    intro: 'Practical reading for owners and teams who want a website, an app or a tool that earns its place. What you gain, and how to get it.',
    latest: 'Read our latest articles',
    all: 'All articles',
    read: 'Read the article',
    minutes: 'min read',
    gains: 'What you gain',
    more: 'Keep reading',
    ctaTitle: 'Let’s talk about your project',
    ctaText: 'Tell us what you want to achieve. We come back to you with a clear next step.',
    ctaButton: 'Start a project',
    back: 'All articles',
    domains: { web: 'Web', mobile: 'Mobile', business: 'Business tools', strategy: 'Strategy', trust: 'Trust' } as Record<Domain, string>,
  },
  fr: {
    nav: 'Articles',
    kicker: 'Articles',
    title: 'Des idées pour faire *grandir* votre activité',
    intro:
      'Des lectures concrètes pour les dirigeants et les équipes qui veulent un site, une application ou un outil qui rapporte. Ce que vous gagnez, et comment l’obtenir.',
    latest: 'Lire nos derniers articles',
    all: 'Tous les articles',
    read: 'Lire l’article',
    minutes: 'min de lecture',
    gains: 'Ce que vous gagnez',
    more: 'À lire aussi',
    ctaTitle: 'Parlons de votre projet',
    ctaText: 'Dites-nous ce que vous voulez atteindre. Nous revenons vers vous avec une prochaine étape claire.',
    ctaButton: 'Lancer un projet',
    back: 'Tous les articles',
    domains: { web: 'Web', mobile: 'Mobile', business: 'Outils métier', strategy: 'Stratégie', trust: 'Confiance' } as Record<Domain, string>,
  },
} as const;

export const ARTICLES: Article[] = [
  {
    slug: 'website-losing-customers',
    domain: 'web',
    minutes: 5,
    date: '2026-12-10',
    en: {
      title: '5 signs your website is costing you customers',
      excerpt: 'Most visitors never tell you why they left. These five signals do, and each one is fixable.',
      lead: 'A website is your shop window, open day and night. When it works, it brings in enquiries while you sleep. When it does not, it quietly sends customers to a competitor, and you never see them go.',
      blocks: [
        {
          h: '1. It is slow, especially on a phone',
          p: [
            'Most people now visit on a phone, often on a weak connection. A page that takes several seconds to show something loses a large share of visitors before they have read a word.',
            'The fix is rarely cosmetic: lighter images, less code sent to the browser, and a structure built for speed from the start. This is where a custom-built site beats a heavy template.',
          ],
        },
        {
          h: '2. Visitors cannot tell what you do or what to do next',
          p: [
            'Within a few seconds a visitor should know what you offer, who it is for and what the next step is. If your home page needs scrolling and guessing, they will leave.',
          ],
          list: [
            'One clear promise at the top of the page',
            'One main action, such as “Request a quote” or “Book a call”',
            'Proof close to that action: results, clients, real work',
          ],
        },
        {
          h: '3. It looks dated or broken on some devices',
          p: [
            'People judge the quality of your work by the quality of your site, in seconds. A layout that breaks on a phone, or a design from another era, suggests the rest of your business is the same.',
          ],
        },
        {
          h: '4. Contacting you is harder than it should be',
          p: [
            'Every extra field, hidden button or slow form costs you enquiries. The best contact paths are short, visible on every page and confirm clearly that your message arrived.',
          ],
        },
        {
          h: '5. You cannot find yourself, and you cannot measure anything',
          p: [
            'A site that search engines cannot read, or that nobody measures, cannot improve. Clean structure, proper page titles and simple analytics turn guesswork into decisions.',
          ],
        },
      ],
      gains: [
        'More enquiries from the same number of visitors',
        'A professional image that builds trust at first glance',
        'A site that is found, measured and improved over time',
      ],
    },
    fr: {
      title: '5 signes que votre site vous fait perdre des clients',
      excerpt: 'La plupart des visiteurs ne vous disent jamais pourquoi ils sont partis. Ces cinq signaux, eux, le disent, et chacun se corrige.',
      lead: 'Votre site est votre vitrine, ouverte jour et nuit. Quand il fonctionne, il vous apporte des demandes pendant que vous dormez. Quand il ne fonctionne pas, il envoie discrètement vos clients chez un concurrent, sans que vous les voyiez partir.',
      blocks: [
        {
          h: '1. Il est lent, surtout sur téléphone',
          p: [
            'La plupart des gens visitent désormais depuis un téléphone, souvent avec une connexion faible. Une page qui met plusieurs secondes à s’afficher perd une grande partie de ses visiteurs avant qu’ils aient lu un mot.',
            'La solution est rarement cosmétique : des images plus légères, moins de code envoyé au navigateur, et une structure pensée pour la vitesse dès le départ. C’est là qu’un site conçu sur mesure l’emporte sur un modèle lourd.',
          ],
        },
        {
          h: '2. On ne comprend pas ce que vous faites ni quoi faire ensuite',
          p: [
            'En quelques secondes, un visiteur doit savoir ce que vous proposez, à qui cela s’adresse et quelle est l’étape suivante. Si votre page d’accueil oblige à défiler et à deviner, il part.',
          ],
          list: [
            'Une promesse claire en haut de la page',
            'Une action principale, comme « Demander un devis » ou « Réserver un appel »',
            'Des preuves à côté de cette action : résultats, clients, réalisations',
          ],
        },
        {
          h: '3. Il paraît daté, ou cassé sur certains appareils',
          p: [
            'On juge la qualité de votre travail à la qualité de votre site, en quelques secondes. Une mise en page qui se casse sur téléphone, ou un design d’une autre époque, laisse penser que le reste de votre activité est pareil.',
          ],
        },
        {
          h: '4. Vous contacter est plus difficile que nécessaire',
          p: [
            'Chaque champ en trop, bouton caché ou formulaire lent vous coûte des demandes. Les meilleurs parcours de contact sont courts, visibles sur chaque page et confirment clairement que votre message est bien arrivé.',
          ],
        },
        {
          h: '5. On ne vous trouve pas, et vous ne mesurez rien',
          p: [
            'Un site que les moteurs de recherche ne savent pas lire, ou que personne ne mesure, ne peut pas progresser. Une structure propre, de bons titres de page et des statistiques simples transforment les suppositions en décisions.',
          ],
        },
      ],
      gains: [
        'Plus de demandes avec le même nombre de visiteurs',
        'Une image professionnelle qui inspire confiance au premier regard',
        'Un site trouvé, mesuré et amélioré dans le temps',
      ],
    },
  },
  {
    slug: 'mobile-app-loyalty',
    domain: 'mobile',
    minutes: 5,
    date: '2026-12-09',
    en: {
      title: 'Why a mobile app keeps customers coming back',
      excerpt: 'A website gets people to find you once. An app on their phone gets them to come back, again and again.',
      lead: 'A website is where customers discover you. An app is where they stay. It sits on the screen they look at a hundred times a day, and that changes the relationship between you and your customers.',
      blocks: [
        {
          h: 'You become part of their daily routine',
          p: [
            'An icon on the home screen is a permanent reminder. Customers do not need to remember your web address or search for you: they tap, and they are in. For anything people use repeatedly, such as ordering, booking, tracking or learning, that small difference turns occasional visitors into regular users.',
          ],
        },
        {
          h: 'You can speak to them at the right moment',
          p: [
            'Notifications let you tell a customer that their order is ready, that their appointment is tomorrow, or that something they wanted is back. Used with care, they are the most direct channel you own, with no dependence on an algorithm or an inbox.',
          ],
        },
        {
          h: 'You offer a better experience than a web page',
          p: [
            'Apps open faster, work with the phone’s camera, location and secure sign-in, and can keep working when the connection drops. Everything feels built for the device, because it is.',
          ],
          list: [
            'Sign in with a fingerprint or face instead of a password',
            'Scan, photograph or locate in one tap',
            'Keep working with a weak or missing connection',
          ],
        },
        {
          h: 'You collect what you need to improve',
          p: [
            'An app shows you which features people use and where they stop. Instead of guessing what to build next, you follow what your customers actually do.',
          ],
        },
        {
          h: 'When an app is the right choice',
          p: [
            'An app pays off when customers come back often, when you have something to track or reserve, or when a smooth experience is part of what you sell. If it is only to present your business once, a fast website is enough. We help you choose honestly.',
          ],
        },
      ],
      gains: [
        'Customers who return without being asked',
        'A direct line to your customers at the right moment',
        'A smoother experience than any web page can offer',
        'Real usage data to decide what to improve next',
      ],
    },
    fr: {
      title: 'Pourquoi une application mobile fidélise vos clients',
      excerpt: 'Un site web fait qu’on vous trouve une fois. Une application sur le téléphone fait qu’on revient, encore et encore.',
      lead: 'Un site est l’endroit où vos clients vous découvrent. Une application est l’endroit où ils restent. Elle se trouve sur l’écran qu’ils regardent cent fois par jour, et cela change la relation entre vous et vos clients.',
      blocks: [
        {
          h: 'Vous entrez dans leur routine quotidienne',
          p: [
            'Une icône sur l’écran d’accueil est un rappel permanent. Vos clients n’ont pas besoin de retenir votre adresse ni de vous chercher : ils touchent l’icône, et ils sont dedans. Pour tout ce qui se répète, comme commander, réserver, suivre ou apprendre, cette petite différence transforme des visiteurs occasionnels en utilisateurs réguliers.',
          ],
        },
        {
          h: 'Vous leur parlez au bon moment',
          p: [
            'Les notifications permettent d’annoncer qu’une commande est prête, qu’un rendez-vous a lieu demain, ou que ce qu’ils attendaient est de retour. Utilisées avec soin, elles sont le canal le plus direct que vous possédez, sans dépendre d’un algorithme ni d’une boîte mail.',
          ],
        },
        {
          h: 'Vous offrez une meilleure expérience qu’une page web',
          p: [
            'Une application s’ouvre plus vite, exploite l’appareil photo, la localisation et la connexion sécurisée du téléphone, et peut continuer à fonctionner quand la connexion saute. Tout paraît conçu pour l’appareil, parce que c’est le cas.',
          ],
          list: [
            'Se connecter avec l’empreinte ou le visage plutôt qu’un mot de passe',
            'Scanner, photographier ou localiser en un geste',
            'Continuer à travailler avec une connexion faible ou absente',
          ],
        },
        {
          h: 'Vous recueillez de quoi vous améliorer',
          p: [
            'Une application montre quelles fonctions sont utilisées et où les gens s’arrêtent. Au lieu de deviner quoi construire ensuite, vous suivez ce que vos clients font réellement.',
          ],
        },
        {
          h: 'Quand une application est le bon choix',
          p: [
            'Elle rapporte quand vos clients reviennent souvent, quand il y a quelque chose à suivre ou à réserver, ou quand la fluidité fait partie de ce que vous vendez. Si c’est seulement pour présenter votre activité une fois, un site rapide suffit. Nous vous aidons à choisir honnêtement.',
          ],
        },
      ],
      gains: [
        'Des clients qui reviennent sans qu’on les relance',
        'Une ligne directe avec vos clients au bon moment',
        'Une expérience plus fluide que n’importe quelle page web',
        'Des données d’usage réelles pour décider quoi améliorer',
      ],
    },
  },
  {
    slug: 'spreadsheet-to-software',
    domain: 'business',
    minutes: 5,
    date: '2026-12-08',
    en: {
      title: 'From paper and spreadsheets to software that fits your work',
      excerpt: 'The hours your team spends copying, checking and chasing are hours not spent on customers. Here is what you get back.',
      lead: 'Spreadsheets and paper forms are where most businesses start, and they work, until they do not. The signs are familiar: the same data typed twice, a file that only one person understands, a mistake found too late.',
      blocks: [
        {
          h: 'You get hours back, every week',
          p: [
            'Typing the same information into several places, sending files by email, searching for the latest version: none of this makes you money. Software built around your process removes these steps, so your team spends its time on work that matters.',
          ],
        },
        {
          h: 'You make fewer mistakes',
          p: [
            'Manual work means errors, and errors are costly: a wrong quantity, a missed deadline, a lost order. A tool that checks entries, calculates for you and records every change catches mistakes where they begin.',
          ],
        },
        {
          h: 'Everyone sees the same, up-to-date information',
          p: [
            'When data lives in one place, nobody works from an old copy. Managers see the real situation, teams stay in sync, and a colleague’s absence no longer stops the work.',
          ],
          list: ['One source of truth instead of many files', 'Clear roles: who can see and change what', 'A history of who did what, and when'],
        },
        {
          h: 'The tool fits you, not the other way around',
          p: [
            'Off-the-shelf software forces you to adapt to it. A custom tool follows how you really work, includes what you need and leaves out what you do not. Desktop software is often the best choice for heavy daily use: fast, reliable and available even without internet.',
          ],
        },
        {
          h: 'Starting small is the best way',
          p: [
            'You do not have to replace everything at once. We usually begin with the one process that costs you the most time, deliver it quickly, and extend from there as the value is proven.',
          ],
        },
      ],
      gains: [
        'Hours of repetitive work removed each week',
        'Fewer errors, caught early',
        'One reliable source of information for the whole team',
        'A tool shaped around the way you work',
      ],
    },
    fr: {
      title: 'Du papier et d’Excel à un logiciel qui vous ressemble',
      excerpt:
        'Les heures que votre équipe passe à recopier, vérifier et relancer ne sont pas passées auprès des clients. Voici ce que vous récupérez.',
      lead: 'Les tableurs et les formulaires papier sont le point de départ de la plupart des entreprises, et ils fonctionnent, jusqu’au jour où ce n’est plus le cas. Les signes sont connus : la même donnée saisie deux fois, un fichier que seule une personne comprend, une erreur trouvée trop tard.',
      blocks: [
        {
          h: 'Vous récupérez des heures, chaque semaine',
          p: [
            'Saisir la même information à plusieurs endroits, envoyer des fichiers par e-mail, chercher la dernière version : rien de cela ne rapporte de l’argent. Un logiciel construit autour de votre fonctionnement supprime ces étapes, et votre équipe consacre son temps à ce qui compte.',
          ],
        },
        {
          h: 'Vous faites moins d’erreurs',
          p: [
            'Le travail manuel produit des erreurs, et elles coûtent cher : une mauvaise quantité, une échéance manquée, une commande perdue. Un outil qui vérifie les saisies, calcule à votre place et garde la trace de chaque changement attrape les erreurs là où elles naissent.',
          ],
        },
        {
          h: 'Tout le monde voit la même information à jour',
          p: [
            'Quand les données vivent au même endroit, personne ne travaille sur une ancienne copie. Les responsables voient la situation réelle, les équipes restent synchronisées, et l’absence d’un collègue n’arrête plus le travail.',
          ],
          list: [
            'Une seule source de vérité au lieu de multiples fichiers',
            'Des rôles clairs : qui voit et modifie quoi',
            'Un historique de qui a fait quoi, et quand',
          ],
        },
        {
          h: 'L’outil s’adapte à vous, pas l’inverse',
          p: [
            'Un logiciel standard vous oblige à vous adapter. Un outil sur mesure suit votre façon de travailler réelle, contient ce qu’il vous faut et laisse de côté le reste. Un logiciel de bureau est souvent le meilleur choix pour un usage quotidien intensif : rapide, fiable et disponible même sans internet.',
          ],
        },
        {
          h: 'Commencer petit est la meilleure méthode',
          p: [
            'Inutile de tout remplacer d’un coup. Nous commençons en général par le processus qui vous coûte le plus de temps, nous le livrons rapidement, puis nous étendons au fur et à mesure que la valeur est démontrée.',
          ],
        },
      ],
      gains: [
        'Des heures de travail répétitif supprimées chaque semaine',
        'Moins d’erreurs, repérées tôt',
        'Une source d’information fiable pour toute l’équipe',
        'Un outil façonné autour de votre manière de travailler',
      ],
    },
  },
  {
    slug: 'native-cross-platform-or-web',
    domain: 'strategy',
    minutes: 6,
    date: '2026-12-07',
    en: {
      title: 'Native, cross-platform or web: the choice that serves your business',
      excerpt: 'Three ways to reach your customers on their devices. Each wins in a different situation.',
      lead: 'Before building anything, one question shapes the result: where will your customers use it? The answer decides whether you need a native app, a cross-platform app or a web application, and choosing well saves months.',
      blocks: [
        {
          h: 'Web application: reach everyone, instantly',
          p: [
            'A web application runs in the browser on any device, with nothing to install and updates that reach everyone at once. It is the fastest way to put a service in front of customers, and the natural choice for platforms, dashboards, booking and online sales.',
          ],
          list: [
            'Best for: reach, speed to market, content and services',
            'Limits: less access to some phone features, and no icon on the home screen unless you add one',
          ],
        },
        {
          h: 'Native app: the best experience on one platform',
          p: [
            'A native app is built specifically for iPhone or for Android. It is the smoothest, fastest and most polished option, with full access to the device. When the experience itself is what you sell, such as demanding visuals, camera, sensors or heavy daily use, native is hard to beat.',
          ],
          list: ['Best for: top performance and deep use of the device', 'Limits: one version per platform to build and maintain'],
        },
        {
          h: 'Cross-platform app: one build, both stores',
          p: [
            'A cross-platform app shares most of its code between iPhone and Android. You reach both audiences with one team and one schedule, and you keep a real app on the home screen. For most business apps it is an excellent balance.',
          ],
          list: ['Best for: reaching both platforms efficiently', 'Limits: a few very specialised features may still need native work'],
        },
        {
          h: 'How we help you decide',
          p: [
            'We start from your goal, not from a technology: who your customers are, what they do most often, and how fast you need to launch. Often the answer is a mix, for example a web platform first, then an app once usage is proven. We tell you honestly which option fits, even when it is the simplest one.',
          ],
        },
      ],
      gains: [
        'The right technology for your goal, not the trendiest',
        'Less time lost on a path that does not fit',
        'A product that reaches customers where they already are',
      ],
    },
    fr: {
      title: 'Native, multiplateforme ou web : le choix qui sert votre activité',
      excerpt: 'Trois façons d’atteindre vos clients sur leurs appareils. Chacune l’emporte dans une situation différente.',
      lead: 'Avant de construire quoi que ce soit, une question façonne le résultat : où vos clients vont-ils l’utiliser ? La réponse décide s’il vous faut une application native, multiplateforme ou une application web, et bien choisir fait gagner des mois.',
      blocks: [
        {
          h: 'Application web : joindre tout le monde, tout de suite',
          p: [
            'Une application web fonctionne dans le navigateur sur n’importe quel appareil, sans rien installer, et ses mises à jour arrivent chez tout le monde en même temps. C’est la façon la plus rapide de placer un service devant vos clients, et le choix naturel pour les plateformes, les tableaux de bord, la réservation et la vente en ligne.',
          ],
          list: [
            'Idéal pour : la portée, la rapidité de lancement, les contenus et services',
            'Limites : accès réduit à certaines fonctions du téléphone, et pas d’icône sur l’écran d’accueil sauf à l’ajouter',
          ],
        },
        {
          h: 'Application native : la meilleure expérience sur une plateforme',
          p: [
            'Une application native est conçue spécialement pour iPhone ou pour Android. C’est l’option la plus fluide, la plus rapide et la plus soignée, avec un accès complet à l’appareil. Quand l’expérience elle-même est ce que vous vendez, comme des visuels exigeants, la caméra, les capteurs ou un usage quotidien intensif, le natif est difficile à battre.',
          ],
          list: [
            'Idéal pour : la performance maximale et l’usage poussé de l’appareil',
            'Limites : une version par plateforme à construire et à maintenir',
          ],
        },
        {
          h: 'Application multiplateforme : une base, deux boutiques',
          p: [
            'Une application multiplateforme partage l’essentiel de son code entre iPhone et Android. Vous touchez les deux publics avec une équipe et un calendrier, et vous gardez une vraie application sur l’écran d’accueil. Pour la plupart des applications d’entreprise, c’est un excellent équilibre.',
          ],
          list: [
            'Idéal pour : joindre les deux plateformes efficacement',
            'Limites : quelques fonctions très spécialisées peuvent encore demander du natif',
          ],
        },
        {
          h: 'Comment nous vous aidons à décider',
          p: [
            'Nous partons de votre objectif, pas d’une technologie : qui sont vos clients, ce qu’ils font le plus souvent, et à quelle vitesse vous devez lancer. La réponse est souvent un mélange, par exemple une plateforme web d’abord, puis une application une fois l’usage prouvé. Nous vous disons honnêtement quelle option convient, même quand c’est la plus simple.',
          ],
        },
      ],
      gains: [
        'La bonne technologie pour votre objectif, pas la plus à la mode',
        'Moins de temps perdu sur une voie qui ne convient pas',
        'Un produit qui rejoint vos clients là où ils sont déjà',
      ],
    },
  },
  {
    slug: 'launch-first-version-fast',
    domain: 'strategy',
    minutes: 5,
    date: '2026-12-06',
    en: {
      title: 'Launch a first version in weeks, not months',
      excerpt: 'The MVP approach: put a focused product in front of real customers early, and let their answers guide the rest.',
      lead: 'Many good ideas never launch because they try to be perfect first. The businesses that win are often the ones that reach customers early, learn what really matters and improve from there.',
      blocks: [
        {
          h: 'What an MVP really is',
          p: [
            'An MVP, a minimum viable product, is the smallest version that solves one real problem well. It is not an unfinished product: it is a focused one. It does fewer things, but it does them properly, and it is ready for real users.',
          ],
        },
        {
          h: 'You reach the market before your competitors',
          p: [
            'Time is an advantage you cannot buy back. A product live in weeks starts collecting customers, feedback and revenue while others are still planning. Being first with something good often matters more than being later with something complete.',
          ],
        },
        {
          h: 'You spend where it counts',
          p: [
            'Without real feedback, it is easy to build features nobody needs. Launching a focused first version shows you what customers actually use and ask for, so every next step is based on evidence rather than opinion.',
          ],
          list: [
            'Choose the one problem that matters most',
            'Build only what solves it, to a high standard',
            'Release, watch how people use it, then decide what comes next',
          ],
        },
        {
          h: 'You can show it, test it and sell it sooner',
          p: [
            'A working product convinces customers, partners and investors far better than a presentation. It lets you test your idea in the real world and adjust before committing further.',
          ],
        },
        {
          h: 'How we work',
          p: [
            'We define the essential scope with you, build in short steps you can see and try, and deliver something solid that is designed to grow. What you launch first is the foundation of what comes next, not something to throw away.',
          ],
        },
      ],
      gains: [
        'A live product in weeks, not months',
        'Real customer feedback before major investment',
        'Decisions based on what people actually use',
        'A solid foundation that grows with your business',
      ],
    },
    fr: {
      title: 'Lancer une première version en quelques semaines, pas en mois',
      excerpt: 'La méthode du MVP : mettre tôt un produit ciblé devant de vrais clients, et laisser leurs réponses guider la suite.',
      lead: 'Beaucoup de bonnes idées ne sortent jamais parce qu’elles veulent d’abord être parfaites. Les entreprises qui gagnent sont souvent celles qui atteignent leurs clients tôt, apprennent ce qui compte vraiment et s’améliorent ensuite.',
      blocks: [
        {
          h: 'Ce qu’est réellement un MVP',
          p: [
            'Un MVP, produit minimum viable, est la plus petite version qui résout bien un vrai problème. Ce n’est pas un produit inachevé : c’est un produit ciblé. Il fait moins de choses, mais il les fait correctement, et il est prêt pour de vrais utilisateurs.',
          ],
        },
        {
          h: 'Vous arrivez sur le marché avant vos concurrents',
          p: [
            'Le temps est un avantage qu’on ne rachète pas. Un produit en ligne en quelques semaines commence à recueillir des clients, des retours et du chiffre d’affaires pendant que d’autres planifient encore. Être le premier avec quelque chose de bon compte souvent plus qu’arriver plus tard avec quelque chose de complet.',
          ],
        },
        {
          h: 'Vous investissez là où cela compte',
          p: [
            'Sans retours réels, il est facile de construire des fonctions dont personne n’a besoin. Lancer une première version ciblée vous montre ce que les clients utilisent et demandent vraiment, et chaque étape suivante repose sur des faits plutôt que sur des opinions.',
          ],
          list: [
            'Choisir le seul problème qui compte le plus',
            'Construire uniquement ce qui le résout, à un haut niveau de qualité',
            'Publier, observer l’usage, puis décider de la suite',
          ],
        },
        {
          h: 'Vous pouvez le montrer, le tester et le vendre plus tôt',
          p: [
            'Un produit qui fonctionne convainc clients, partenaires et investisseurs bien mieux qu’une présentation. Il permet de tester votre idée dans la vie réelle et d’ajuster avant de vous engager davantage.',
          ],
        },
        {
          h: 'Notre façon de travailler',
          p: [
            'Nous définissons avec vous le périmètre essentiel, nous construisons par petites étapes que vous voyez et essayez, et nous livrons quelque chose de solide, conçu pour grandir. Ce que vous lancez en premier est la base de la suite, pas quelque chose à jeter.',
          ],
        },
      ],
      gains: [
        'Un produit en ligne en quelques semaines, pas en mois',
        'De vrais retours clients avant d’investir lourdement',
        'Des décisions fondées sur ce que les gens utilisent réellement',
        'Une base solide qui grandit avec votre activité',
      ],
    },
  },
  {
    slug: 'choose-a-software-partner',
    domain: 'trust',
    minutes: 6,
    date: '2026-12-05',
    en: {
      title: 'How to choose a software partner: the questions that matter',
      excerpt: 'The questions to ask before you sign, and what a good answer sounds like.',
      lead: 'Choosing who builds your product is one of the most important decisions you will make. A good partner gives you a product you are proud of and a calm project. A poor one gives you delays and surprises. These questions help you tell them apart.',
      blocks: [
        {
          h: 'Have they built things like this, and can you see them?',
          p: [
            'Ask for real, live work you can open, not only screenshots. A team with published apps and public code can show you how it builds and how its products behave in the real world.',
          ],
        },
        {
          h: 'Who will actually do the work?',
          p: [
            'Ask who your contact is, who writes the code and how you will talk to them. Direct access to the people building your product removes misunderstandings and speeds everything up.',
          ],
        },
        {
          h: 'How do they involve you along the way?',
          p: [
            'Good projects are visible. Look for short cycles where you see and try working versions regularly, rather than a long silence followed by a big reveal.',
          ],
          list: ['Regular demos of real, working progress', 'Clear priorities that you can change', 'No surprises: problems are raised early'],
        },
        {
          h: 'Will you own what they build?',
          p: [
            'You should own your product, its code and its data, with clear documentation, so you are never locked in. Ask this directly, and expect a straight answer.',
          ],
        },
        {
          h: 'What happens after launch?',
          p: [
            'Software needs care: updates, fixes, security and new ideas. A good partner plans for this from the start and stays available, instead of disappearing on delivery day.',
          ],
        },
        {
          h: 'How do they treat quality and security?',
          p: [
            'Look for testing, clean and documented code, and attention to protecting your users’ data. These are invisible when done well and very costly when ignored.',
          ],
        },
        {
          h: 'Do they tell you the truth, even when it is inconvenient?',
          p: [
            'The best sign of a good partner is honesty: telling you when an idea is too complicated, when a cheaper path exists, or when you do not need what you asked for. That is the kind of partner we aim to be.',
          ],
        },
      ],
      gains: [
        'A project that stays visible, calm and on track',
        'A product and code that belong to you',
        'Support that continues after launch',
        'A partner who tells you the truth',
      ],
    },
    fr: {
      title: 'Comment choisir son prestataire informatique : les questions qui comptent',
      excerpt: 'Les questions à poser avant de signer, et à quoi ressemble une bonne réponse.',
      lead: 'Choisir qui construit votre produit est l’une des décisions les plus importantes que vous prendrez. Un bon partenaire vous donne un produit dont vous êtes fier et un projet serein. Un mauvais vous donne des retards et des surprises. Ces questions aident à les distinguer.',
      blocks: [
        {
          h: 'Ont-ils déjà construit ce genre de produit, et pouvez-vous le voir ?',
          p: [
            'Demandez des réalisations réelles et en ligne que vous pouvez ouvrir, pas seulement des captures d’écran. Une équipe qui a des applications publiées et du code public peut vous montrer comment elle construit et comment ses produits se comportent dans la vraie vie.',
          ],
        },
        {
          h: 'Qui va réellement faire le travail ?',
          p: [
            'Demandez qui est votre interlocuteur, qui écrit le code et comment vous allez lui parler. Un accès direct aux personnes qui construisent votre produit supprime les malentendus et accélère tout.',
          ],
        },
        {
          h: 'Comment vous impliquent-ils en cours de route ?',
          p: [
            'Les bons projets sont visibles. Cherchez des cycles courts où vous voyez et essayez régulièrement des versions qui fonctionnent, plutôt qu’un long silence suivi d’une grande révélation.',
          ],
          list: [
            'Des démonstrations régulières d’un avancement réel',
            'Des priorités claires que vous pouvez changer',
            'Pas de surprise : les problèmes sont signalés tôt',
          ],
        },
        {
          h: 'Posséderez-vous ce qu’ils construisent ?',
          p: [
            'Vous devez posséder votre produit, son code et ses données, avec une documentation claire, pour ne jamais être prisonnier. Posez la question directement, et attendez une réponse nette.',
          ],
        },
        {
          h: 'Que se passe-t-il après le lancement ?',
          p: [
            'Un logiciel demande des soins : mises à jour, corrections, sécurité et nouvelles idées. Un bon partenaire le prévoit dès le départ et reste disponible, au lieu de disparaître le jour de la livraison.',
          ],
        },
        {
          h: 'Comment traitent-ils la qualité et la sécurité ?',
          p: [
            'Cherchez des tests, un code propre et documenté, et une attention portée à la protection des données de vos utilisateurs. C’est invisible quand c’est bien fait, et très coûteux quand c’est négligé.',
          ],
        },
        {
          h: 'Vous disent-ils la vérité, même quand elle dérange ?',
          p: [
            'Le meilleur signe d’un bon partenaire est l’honnêteté : vous dire qu’une idée est trop compliquée, qu’une voie plus simple existe, ou que vous n’avez pas besoin de ce que vous demandez. C’est le partenaire que nous voulons être.',
          ],
        },
      ],
      gains: [
        'Un projet qui reste visible, serein et dans les temps',
        'Un produit et un code qui vous appartiennent',
        'Un accompagnement qui continue après le lancement',
        'Un partenaire qui vous dit la vérité',
      ],
    },
  },
];

export const articleBySlug = (slug: string) => ARTICLES.find((a) => a.slug === slug);
