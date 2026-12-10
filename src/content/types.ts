import type { LinkKind, Platform, WorkKind } from './portfolio';

// Content model shared by the pre-renderer and the tests. Every locale implements `Dict`, so a missing
// translation is a type error, not a blank on the page.

/** English first (default, served at /); the others under /<code>/. es = Spain, es-419 = Latin America, pt = Brazil, no = Norwegian Bokmål. */
export const LOCALES = ['en', 'fr', 'it', 'pt', 'es', 'es-419', 'ar', 'de', 'sv', 'no', 'ja', 'zh'] as const;
export type Locale = (typeof LOCALES)[number];

export const SERVICE_IDS = ['web', 'mobile', 'desktop', 'ai', 'cloud', 'systems', 'automation', 'design'] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];

export const PROJECT_KINDS = ['tools', 'systems', 'learning'] as const;
export type ProjectKind = (typeof PROJECT_KINDS)[number];

export const LAB_IDS = ['flow', 'cloth', 'path', 'flock'] as const;
export type LabId = (typeof LAB_IDS)[number];

export const TECH_CATEGORIES = ['languages', 'apps', 'web', 'ai', 'infra', 'quality'] as const;
export type TechCategory = (typeof TECH_CATEGORIES)[number];

/** Web platform features detected in a project's sources by scripts/scan-projects.mjs. */
export const FEATURE_IDS = [
  'webgl2',
  'canvas2d',
  'svg',
  'workers',
  'github-api',
  'local-storage',
  'indexeddb',
  'web-audio',
  'pointer-events',
  'keyboard',
  'animation-loop',
  'clipboard',
  'file-api',
] as const;
export type FeatureId = (typeof FEATURE_IDS)[number];

/** Case-study copy for one live project. `summary` for en/fr comes from projects.json. */
export interface ProjectCopy {
  summary: string;
  problem: string;
  approach: string;
  features: [string, string, string, string];
  challenges: [string, string];
  /** Labels of the architecture pipeline, left to right (same length in every locale). */
  architecture: [string, string, string, string, string];
}

export interface ServiceCopy {
  title: string;
  /** One sentence, shown in the capabilities explorer. */
  lead: string;
  /** The services in this capability area. */
  list: string[];
  /** Two short paragraphs for the service page. */
  body: [string, string];
  /** What the client gets. */
  outcomes: [string, string, string];
}

export interface ProcessStep {
  title: string;
  value: string;
  deliverables: string;
}

export interface Dict {
  /** BCP 47 tag for <html lang> and hreflang. */
  tag: string;
  dir: 'ltr' | 'rtl';
  /** Name of the language in itself, for the language menu. */
  name: string;
  meta: { title: string; description: string; workTitle: string; servicesTitle: string };
  nav: {
    skip: string;
    work: string;
    services: string;
    openSource: string;
    lab: string;
    process: string;
    studio: string;
    contact: string;
    start: string;
    menu: string;
    close: string;
    language: string;
    theme: string;
    home: string;
  };
  langSuggest: { text: string; accept: string; dismiss: string };
  hero: {
    kicker: string;
    /** Title with one *emphasised* part. */
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    figure: string;
    stats: [string, string, string];
    scroll: string;
    canvasLabel: string;
  };
  proof: {
    title: string;
    apps: string;
    installs: string;
    projects: string;
    stars: string;
    platforms: string;
    /** With a {date} placeholder. */
    note: string;
  };
  work: {
    kicker: string;
    title: string;
    intro: string;
    all: string;
    kinds: Record<WorkKind, string>;
    platforms: Record<Platform, string>;
    links: Record<LinkKind, string>;
    stars: string;
    installs: string;
    indexTitle: string;
    count: string;
    showAll: string;
    /** One sentence per portfolio item, keyed by WorkItem id. */
    items: Record<string, string>;
    /** A longer line for the featured items. */
    featured: Record<string, string>;
  };
  openSource: {
    kicker: string;
    title: string;
    intro: string;
    kinds: Record<ProjectKind, string>;
    openDemo: string;
    source: string;
    caseStudy: string;
    nature: string;
    demoLanguages: string;
    soonTitle: string;
    soonText: string;
    soonLabel: string;
    stats: string;
  };
  caseStudy: {
    back: string;
    problem: string;
    approach: string;
    features: string;
    challenges: string;
    architecture: string;
    facts: string;
    factsNote: string;
    stack: string;
    next: string;
    previous: string;
    unitTests: string;
    e2eTests: string;
    jsGzip: string;
    runtimeDeps: string;
    none: string;
    lines: string;
    commits: string;
    ctaTitle: string;
    ctaText: string;
    features_: Record<FeatureId, string>;
  };
  services: {
    kicker: string;
    title: string;
    intro: string;
    proof: string;
    proofNone: string;
    learnMore: string;
    outcomes: string;
    pageCta: string;
    others: string;
    items: Record<ServiceId, ServiceCopy>;
  };
  lab: {
    kicker: string;
    title: string;
    intro: string;
    run: string;
    pause: string;
    resume: string;
    reset: string;
    loading: string;
    unsupported: string;
    more: string;
    items: Record<LabId, { title: string; text: string; hint: string }>;
  };
  process: {
    kicker: string;
    title: string;
    intro: string;
    steps: [ProcessStep, ProcessStep, ProcessStep, ProcessStep, ProcessStep, ProcessStep, ProcessStep, ProcessStep];
  };
  studio: {
    kicker: string;
    title: string;
    intro: string;
    partner: string;
    principlesTitle: string;
    principles: [string, string][];
    ecosystemTitle: string;
    ecosystemIntro: string;
    ecosystemHint: string;
    usedIn: string;
    categories: Record<TechCategory, string>;
  };
  contact: {
    kicker: string;
    title: string;
    intro: string;
    stepLabels: [string, string, string, string, string];
    stepOf: string;
    typeQuestion: string;
    types: Record<string, string>;
    goalsQuestion: string;
    goalsPlaceholder: string;
    platformsQuestion: string;
    platforms: Record<string, string>;
    featuresQuestion: string;
    features: Record<string, string>;
    featuresOther: string;
    budgetQuestion: string;
    budgetNote: string;
    budgets: Record<string, string>;
    timelineQuestion: string;
    timelines: Record<string, string>;
    name: string;
    email: string;
    company: string;
    country: string;
    details: string;
    detailsPlaceholder: string;
    optional: string;
    consent: string;
    privacy: string;
    back: string;
    next: string;
    review: string;
    submit: string;
    sending: string;
    summary: string;
    edit: string;
    successTitle: string;
    successText: string;
    errorTitle: string;
    errorText: string;
    retry: string;
    required: string;
    invalidEmail: string;
    chooseOne: string;
    tooFast: string;
    honeypot: string;
  };
  footer: { tagline: string; built: string; source: string; languages: string; rights: string; status: string };
  thanks: { title: string; text: string; home: string };
  notFound: { title: string; text: string; home: string };
}
