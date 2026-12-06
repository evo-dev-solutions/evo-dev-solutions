// Minimal static server for local checks: serves a folder the way Netlify does (pretty URLs, 404.html).
// Usage: node scripts/serve.mjs [dir=site] [port=8765]
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';

const root = resolve(process.argv[2] ?? 'site');
const port = Number(process.argv[3] ?? 8765);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json',
  '.webmanifest': 'application/manifest+json',
};

const resolveFile = (urlPath) => {
  const clean = normalize(decodeURIComponent(urlPath.split('?')[0])).replace(/^(\.\.[/\\])+/, '');
  const p = join(root, clean);
  if (!p.startsWith(root)) return null;
  if (existsSync(p) && statSync(p).isFile()) return p;
  if (existsSync(join(p, 'index.html'))) return join(p, 'index.html');
  if (existsSync(p + '.html')) return p + '.html';
  return null;
};

createServer((req, res) => {
  if (req.method === 'POST') {
    // Netlify Forms only exist on Netlify: locally, answer like a missing endpoint so the UI shows its real error path.
    res.writeHead(404, { 'content-type': 'text/plain' }).end('Forms are handled by Netlify in production.');
    return;
  }
  const file = resolveFile(req.url ?? '/');
  if (!file) {
    const nf = join(root, '404.html');
    res.writeHead(404, { 'content-type': types['.html'] }).end(existsSync(nf) ? readFileSync(nf) : 'Not found');
    return;
  }
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
}).listen(port, '127.0.0.1', () => console.log(`serving ${root} on http://127.0.0.1:${port}/`));
