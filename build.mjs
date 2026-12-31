// @ts-check
/**
 * SenseHire website build.
 *
 *   node build.mjs            one-off build of src/ into docs/
 *   node build.mjs --watch    rebuild when anything under src/ changes
 *   node build.mjs --serve    also serve docs/ on http://localhost:4321
 *
 * docs/ is the GitHub Pages root (see CNAME) and is fully generated: never edit it by hand.
 * The generator itself uses only the Node standard library. esbuild is used to minify CSS/JS
 * when it is installed; without it the build still succeeds with unminified assets.
 */
import { createHash } from 'node:crypto';
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync, watch } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawn } from 'node:child_process';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'docs');
const args = new Set(process.argv.slice(2));

/** Import a source module. @param {string} rel */
function load(rel) {
  return import(pathToFileURL(path.join(SRC, rel)).href);
}

async function minify(code, loader) {
  try {
    const esbuild = await import('esbuild');
    const result = await esbuild.transform(code, { loader, minify: true, target: 'es2019', legalComments: 'none' });
    return result.code;
  } catch (error) {
    if (/** @type {NodeJS.ErrnoException} */ (error).code !== 'ERR_MODULE_NOT_FOUND') throw error;
    return code;
  }
}

/** Concatenate every file in a directory in name order. @param {string} dir @param {string} ext */
async function bundle(dir, ext, include = () => true) {
  const names = (await readdir(dir)).filter((n) => n.endsWith(ext) && include(n)).sort();
  const parts = await Promise.all(names.map((n) => readFile(path.join(dir, n), 'utf8')));
  return parts.join('\n');
}

const hash = (text) => createHash('sha256').update(text).digest('hex').slice(0, 10);

async function writeOut(rel, content) {
  const file = path.join(OUT, rel);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content);
}

async function build() {
  const started = Date.now();
  const { site, absoluteUrl } = await load('site.config.mjs');
  const { pages, redirects } = await load('pages/index.mjs');
  const { renderDocument } = await load('components/layout.mjs');
  const { videoSitemap } = await load('components/video.mjs');

  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });

  // 1. Static files (images, fonts, CNAME, .nojekyll, favicon, …) are copied verbatim.
  await cp(path.join(SRC, 'static'), OUT, { recursive: true });

  // 2. CSS and JS bundles. A content hash in the query string busts caches on change.
  const scriptRoutes = new Map([
    ['06-form.js', '/contact/'], ['07-calculator.js', '/roi-calculator/'],
    ['08-pricing.js', '/pricing/'], ['09-signin.js', '/sign-in/'],
    ['10-preview.js', '/'], ['11-faq.js', '/faq/'],
  ]);
  const styles = path.join(SRC, 'styles');
  const scripts = path.join(SRC, 'scripts');
  const css = await minify(await bundle(styles, '.css', n => !n.endsWith('-home.css')), 'css');
  const home = await minify(await bundle(styles, '.css', n => n.endsWith('-home.css')), 'css');
  const js = await minify(await bundle(scripts, '.js', n => !scriptRoutes.has(n)), 'js');
  async function asset(rel, code) {
    await writeOut('assets/' + rel, code);
    return '/assets/' + rel + '?v=' + hash(code);
  }
  const baseAssets = {
    css: await asset('css/site.css', css),
    home: await asset('css/home.css', home),
    js: await asset('js/site.js', js),
  };
  const routeScripts = new Map();
  for (const name of await readdir(scripts)) {
    const route = scriptRoutes.get(name);
    if (!route) continue;
    let source = await readFile(path.join(scripts, name), 'utf8');
    if (name === '10-preview.js') {
      // Keep the role library in the cacheable deferred script, off the initial HTML path.
      const { examples } = await load('components/preview.mjs');
      source = `(function () {\n${source}\nsetupInterviewPreview(${JSON.stringify(examples)});\n})();`;
    }
    const code = await minify(source, 'js');
    routeScripts.set(route, await asset('js/' + name.slice(3), code));
  }

  // 3. Pages.
  const seen = new Set();
  for (const page of pages) {
    if (seen.has(page.path)) throw new Error(`Duplicate page path: ${page.path}`);
    seen.add(page.path);
    const assets = { ...baseAssets, extra: routeScripts.get(page.path) };
    const htmlText = renderDocument(page, { site, assets, pages });
    const rel = page.file ?? path.join(page.path, 'index.html');
    await writeOut(rel, htmlText.replace(/[ \t]+$/gm, ''));
  }

  // 4. Redirect stubs for URLs published by the previous site (GitHub Pages cannot send 301s).
  for (const [from, to] of Object.entries(redirects)) {
    if (!seen.has(to.split('#')[0])) throw new Error(`Redirect target is not a page: ${from} -> ${to}`);
    await writeOut(from, redirectStub(absoluteUrl(to), to));
  }

  // 5. sitemap.xml and robots.txt.
  // Avoid reporting a publication date for every URL on unrelated rebuilds.
  const urls = pages
    .filter((p) => !p.noindex)
    .map((p) => `  <url><loc>${absoluteUrl(p.path)}</loc><priority>${(p.priority ?? 0.6).toFixed(1)}</priority>${(p.videos ?? []).map(videoSitemap).join('')}</url>`);
  await writeOut('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n${urls.join('\n')}\n</urlset>\n`);
  await writeOut('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('/sitemap.xml')}\n`);

  // Keep the requested dossier available to local reviewers only. GitHub Pages
  // receives tracked files. --public also produces a clean archive-ready root.
  const dossier = path.join(ROOT, 'project-docs', 'redesign');
  if (!args.has('--public') && existsSync(dossier)) {
    await cp(dossier, path.join(OUT, '.review'), { recursive: true });
  }

  const kb = (n) => (n / 1024).toFixed(1) + ' KB';
  console.log(`built ${pages.length} pages, ${Object.keys(redirects).length} redirects · shared css ${kb(css.length)} · homepage css ${kb(home.length)} · shared js ${kb(js.length)} · ${Date.now() - started} ms`);
}

/** @param {string} absolute @param {string} relative */
function redirectStub(absolute, relative) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Redirecting…</title>
<link rel="canonical" href="${absolute}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${relative}">
<script>location.replace(${JSON.stringify(relative)} + (location.hash && !${JSON.stringify(relative)}.includes('#') ? location.hash : ''));</script>
</head>
<body><p>This page has moved to <a href="${relative}">${absolute}</a>.</p></body>
</html>
`;
}

await build();

if (args.has('--serve')) {
  const child = spawn(process.execPath, [path.join(ROOT, 'tools/serve.mjs'), OUT, '4321'], { stdio: 'inherit' });
  process.on('exit', () => child.kill());
}

if (args.has('--watch')) {
  // Each rebuild runs in a fresh process so edited modules (and everything they import) reload.
  if (!existsSync(SRC)) throw new Error('src/ not found');
  let timer = /** @type {NodeJS.Timeout | undefined} */ (undefined);
  let running = false;
  watch(SRC, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (running) return;
      running = true;
      spawn(process.execPath, [fileURLToPath(import.meta.url)], { stdio: 'inherit' }).on('exit', () => { running = false; });
    }, 120);
  });
  console.log('watching src/ …');
}
