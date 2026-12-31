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
  '.vtt': 'text/vtt; charset=utf-8',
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
  const headers = {
    'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
    'Cache-Control': 'no-cache', 'Accept-Ranges': 'bytes',
  };
  // Like GitHub Pages: players ask for a video piece by piece, and Safari plays nothing without it.
  const range = status === 200 && /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '');
  if (range && (range[1] || range[2])) {
    const start = range[1] ? Number(range[1]) : Math.max(0, body.length - Number(range[2]));
    const end = Math.min(range[1] && range[2] ? Number(range[2]) : body.length - 1, body.length - 1);
    if (start > end) { res.writeHead(416, { 'Content-Range': `bytes */${body.length}` }).end(); return; }
    res.writeHead(206, { ...headers, 'Content-Range': `bytes ${start}-${end}/${body.length}`, 'Content-Length': end - start + 1 });
    res.end(body.subarray(start, end + 1));
    return;
  }
  res.writeHead(status, { ...headers, 'Content-Length': body.length });
  res.end(body);
}).listen(port, () => console.log(`Serving ${root} at http://localhost:${port}`));
