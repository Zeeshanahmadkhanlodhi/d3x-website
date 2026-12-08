// Minimal static server for dist/, mounted at BASE_PATH (default /d3x-website/). No dependencies.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const root = new URL('../dist/', import.meta.url).pathname;
const rawBase = process.env.BASE_PATH ?? '/d3x-website/';
const base = ('/' + rawBase.replace(/^\/+|\/+$/g, '') + '/').replace(/\/+/g, '/');
const port = Number(process.env.PORT ?? 4321);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json',
};

async function file(p) {
  try { const s = await stat(p); if (s.isDirectory()) return file(join(p, 'index.html')); return await readFile(p); } catch { return null; }
}

createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (base !== '/' && path === base.slice(0, -1)) { res.writeHead(301, { Location: base }); return res.end(); }
  let body = null; let p = '';
  if (path.startsWith(base)) {
    p = normalize(join(root, path.slice(base.length)));
    if (p.startsWith(root)) {
      body = await file(p);
      if (!body && !extname(p)) { // directory without trailing slash
        if (await file(join(p, 'index.html'))) { res.writeHead(301, { Location: path + '/' }); return res.end(); }
      }
    }
  }
  if (!body) {
    res.writeHead(404, { 'Content-Type': types['.html'] });
    return res.end((await file(join(root, '404.html'))) ?? 'Not found');
  }
  const ext = extname(p) || '.html';
  const cache = p.includes('/_astro/') ? 'public, max-age=31536000, immutable' : 'no-cache';
  res.writeHead(200, { 'Content-Type': types[ext] ?? 'application/octet-stream', 'Cache-Control': cache });
  res.end(body);
}).listen(port, () => console.log(`Serving dist at http://localhost:${port}${base}`));
