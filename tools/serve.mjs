// Minimal static file server for local preview and tests (no dependencies).
// Usage: node tools/serve.mjs [dir=docs] [port=4321]
// Mirrors GitHub Pages behaviour closely enough for testing: directory index.html,
// extensionless -> .html, and docs/404.html for unknown paths.
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(process.argv[2] || 'docs');
const port = Number(process.argv[3] || 4321);

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json',
  '.md': 'text/markdown; charset=utf-8', '.mp4': 'video/mp4', '.webm': 'video/webm',
};

async function resolveFile(urlPath) {
  const clean = path.normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, '');
  if (clean.toLowerCase().split(path.sep).includes('.review')) return null;
  const base = path.join(root, clean);
  if (!base.startsWith(root)) return null;
  const candidates = [base, base + '.html', path.join(base, 'index.html')];
  for (const file of candidates) {
    try { if ((await stat(file)).isFile()) return file; } catch { /* try next */ }
  }
  return null;
}

http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  let file;
  try { file = await resolveFile(pathname); } catch { res.writeHead(400).end('Bad request'); return; }
  let status = 200;
  if (!file) { file = await resolveFile('/404.html'); status = 404; }
  if (!file) { res.writeHead(404).end('Not found'); return; }
  const body = await readFile(file);
  res.writeHead(status, {
    'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
    'Cache-Control': 'no-cache',
  });
  res.end(body);
}).listen(port, () => console.log(`Serving ${root} at http://localhost:${port}`));
