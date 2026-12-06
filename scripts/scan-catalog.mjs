// Snapshots the studio's wider portfolio into src/content/generated/catalog.json:
// GitHub repositories (stars, language, topics, links), App Store and Google Play listings, and app icons
// (downloaded once into src/public/apps/, self-hosted because the CSP only allows images from 'self').
// Usage: node scripts/scan-catalog.mjs   (needs `gh` authenticated, ImageMagick, network)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const ICONS = join(ROOT, 'src/public/apps');
mkdirSync(ICONS, { recursive: true });

const GITHUB_ACCOUNT = 'OthmaneBlial';
const REPOS = [
  // desktop
  'MobaRust',
  'Postly',
  'klyndb',
  'rustframe',
  'pdf-editor-offline',
  'audio-capture',
  'Storyboard-Studio',
  'Rivet',
  'marklight',
  // systems
  'universe',
  'droidless',
  'Rift',
  'noOS',
  // ai
  'lightclaw',
  'FreeComputerUse',
  'term_mcp_deepseek',
  'RAGify',
  'web-task-agent',
  'RemotionVidCreator',
  'awesome-openclaw-examples',
  'explainit',
  'anthropic-web-client',
  // tools
  'Regex-For-Humans',
  'Rjest',
  'rusdox',
  'pyffmpegcore',
  'rustdroid',
  'GrowthLab',
  'Metra',
  'docsmaker',
  'text-to-powerpoint',
  // web
  'audiodictations',
  'School-Management-System-using-Laravel5.4',
  'Ecommerce-System-using-Laravel5.4',
  'EASY-ECHARTS-COMPONENTS-FOR-REACT',
  'reselect-for-react',
];
const APPLE_DEVELOPER = '6826295588';
const PLAY_APPS = [
  'com.stackattack.localpdf',
  'com.stackattack.audiodictation',
  'com.stackattack.audiodictationes',
  'com.stackattack.lexicon',
  'com.stackattack.mindcraft',
  'com.stackattack.mova',
  'com.nanocv.app',
];
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36';

const gh = (path) => JSON.parse(execFileSync('gh', ['api', path], { encoding: 'utf8' }));
const get = async (url) => {
  const res = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'en' } });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res;
};
const icon = async (url, name) => {
  const file = join(ICONS, `${name}.webp`);
  const tmp = join(ICONS, `${name}.tmp`);
  writeFileSync(tmp, Buffer.from(await (await get(url)).arrayBuffer()));
  execFileSync('convert', [tmp, '-resize', '192x192', '-quality', '86', file]);
  execFileSync('rm', [tmp]);
  return `/apps/${name}.webp`;
};

const repos = REPOS.map((name) => {
  const r = gh(`repos/${GITHUB_ACCOUNT}/${name}`);
  return {
    id: name.toLowerCase(),
    name: r.name,
    url: r.html_url,
    homepage: r.homepage || null,
    stars: r.stargazers_count,
    language: r.language,
    topics: r.topics ?? [],
    description: r.description ?? '',
    created: r.created_at.slice(0, 10),
    pushed: r.pushed_at.slice(0, 10),
    license: r.license?.spdx_id ?? null,
  };
});

const apple = (await (await get(`https://itunes.apple.com/lookup?id=${APPLE_DEVELOPER}&entity=software&limit=200&country=us`)).json()).results
  .filter((r) => r.wrapperType === 'software')
  .map((r) => ({
    store: 'app-store',
    id: String(r.trackId),
    name: r.trackName,
    url: r.trackViewUrl.split('?')[0],
    genre: r.primaryGenreName,
    devices: [
      ...new Set((r.supportedDevices ?? []).map((d) => (/^iPad/.test(d) ? 'ipados' : /^iPhone|^iPod/.test(d) ? 'ios' : null)).filter(Boolean)),
    ],
    artwork: r.artworkUrl512,
    description: (r.description ?? '').split('\n')[0],
  }));

const play = [];
for (const id of PLAY_APPS) {
  const html = await (await get(`https://play.google.com/store/apps/details?id=${id}&hl=en`)).text();
  const ld = JSON.parse(html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)?.[1] ?? '{}');
  const downloads = html.match(/>([\d.,]+[KMB]?\+)<\/div><div[^>]*>Downloads/)?.[1] ?? null;
  play.push({
    store: 'google-play',
    id,
    name: ld.name ?? id,
    url: `https://play.google.com/store/apps/details?id=${id}`,
    category: ld.applicationCategory ?? null,
    downloads,
    artwork: ld.image ?? null,
    description: ld.description ?? '',
  });
}

for (const a of [...apple, ...play])
  if (a.artwork) a.icon = await icon(a.artwork, a.store === 'app-store' ? `ios-${a.id}` : a.id.replace(/\./g, '-'));

const out = { scannedAt: new Date().toISOString().slice(0, 10), repos, apps: { appStore: apple, googlePlay: play } };
writeFileSync(join(ROOT, 'src/content/generated/catalog.json'), JSON.stringify(out, null, 2) + '\n');
console.log(`catalog: ${repos.length} repositories, ${apple.length} App Store + ${play.length} Google Play listings`);
if (!existsSync(join(ICONS, 'com-stackattack-mova.webp'))) console.warn('icons missing');
