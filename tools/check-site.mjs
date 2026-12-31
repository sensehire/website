// @ts-check
/**
 * Static checks over the built site in docs/. No dependencies; exits non-zero on any error.
 *   - every internal link and #anchor resolves
 *   - one <h1> per page, no skipped heading levels, no duplicate ids
 *   - unique titles and descriptions of sensible length, canonical present
 *   - images have alt, width and height; local assets exist
 *   - videos have controls and captions, load nothing by themselves and never start by themselves
 *   - JSON-LD parses; sitemap lists every indexable page
 *   - no placeholder text
 *   - brand: every logo, icon and social image is a file tools/brand-assets.mjs derived from the
 *     official logo files (hashes in src/content/brand.json), and no other logo file is published
 */
import { createHash } from 'node:crypto';
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'docs');
const errors = [];
const warnings = [];

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (dir === OUT && entry.name === '.review') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

const files = (await walk(OUT)).filter((f) => f.endsWith('.html'));
const exists = async (file) => { try { return (await stat(file)).isFile(); } catch { return false; } };

/** @param {string} urlPath */
async function resolve(urlPath) {
  const clean = urlPath.split('?')[0];
  for (const candidate of [path.join(OUT, clean), path.join(OUT, clean, 'index.html'), path.join(OUT, clean + '.html')]) {
    if (await exists(candidate)) return candidate;
  }
  return null;
}

// Brand files: official sources and their generated derivatives, as published.
const brand = JSON.parse(await readFile(path.join(OUT, '..', 'src/content/brand.json'), 'utf8'));
const brandPaths = new Set([...Object.keys(brand.sources), ...Object.keys(brand.outputs)].map((p) => '/' + p));
const sha256 = async (file) => createHash('sha256').update(await readFile(file)).digest('hex');
for (const [rel, hash] of Object.entries(brand.sources)) {
  const file = path.join(OUT, rel);
  if (!(await exists(file))) errors.push(`brand: official logo file ${rel} is missing`);
  else if ((await sha256(file)) !== hash) errors.push(`brand: ${rel} is not the file the logos were generated from (run npm run brand-assets)`);
}
for (const [rel, out] of Object.entries(brand.outputs)) {
  const file = path.join(OUT, rel);
  if (!(await exists(file))) errors.push(`brand: ${rel} is missing (run npm run brand-assets)`);
  else if ((await sha256(file)) !== out.sha256) errors.push(`brand: ${rel} does not match its generated version (run npm run brand-assets)`);
}
for (const file of await walk(OUT)) {
  const rel = path.relative(OUT, file).split(path.sep).join('/');
  if (/\.(png|svg|ico|jpe?g|webp|avif|gif)$/i.test(rel) && /(logo|wordmark|favicon|touch-icon|brand\/)/i.test(rel) && !brandPaths.has('/' + rel)) {
    errors.push(`brand: ${rel} is a logo file that was not generated from the official logo files`);
  }
}
/** @param {string} value a srcset or a single URL @returns {string[]} root-relative paths */
const urlsOf = (value) => value.split(',').map((part) => part.trim().split(/\s+/)[0]).map((u) => (/^https?:/.test(u) ? new URL(u).pathname : u));

const idsByFile = new Map();
const pagesMeta = [];
const strip = (s) => s.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');

for (const file of files) {
  const htmlText = await readFile(file, 'utf8');
  idsByFile.set(file, new Set([...htmlText.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

for (const file of files) {
  const rel = '/' + path.relative(OUT, file).replace(/index\.html$/, '');
  const raw = await readFile(file, 'utf8');
  const isRedirect = /http-equiv="refresh"/.test(raw);
  const body = strip(raw);

  // Links and anchors
  for (const m of body.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = m[1];
    if (/^(https?:|mailto:|tel:|data:)/.test(url)) continue;
    if (url.startsWith('#')) {
      if (url.length > 1 && !idsByFile.get(file).has(url.slice(1))) errors.push(`${rel}: missing anchor ${url}`);
      continue;
    }
    if (!url.startsWith('/')) { errors.push(`${rel}: relative URL ${url} (use root-absolute paths)`); continue; }
    const [pathPart, hash] = url.split('#');
    const target = await resolve(pathPart);
    if (!target) { errors.push(`${rel}: broken link ${url}`); continue; }
    if (hash && target.endsWith('.html') && !idsByFile.get(target)?.has(hash)) errors.push(`${rel}: missing anchor ${url}`);
  }
  for (const m of raw.matchAll(/srcset="([^"]+)"/g)) {
    for (const part of m[1].split(',')) {
      const url = part.trim().split(/\s+/)[0];
      if (url.startsWith('/') && !(await resolve(url))) errors.push(`${rel}: missing image ${url}`);
    }
  }
  if (isRedirect) continue;

  // Brand: header and footer logos, icons, social image
  const brandLinks = [...raw.matchAll(/<a class="brand"[^>]*>\s*(<img[^>]*>)/g)];
  if (brandLinks.length !== 2) errors.push(`${rel}: expected the logo in the header and the footer, found ${brandLinks.length}`);
  for (const m of brandLinks) {
    for (const attr of m[1].matchAll(/\s(?:src|srcset)="([^"]+)"/g)) {
      for (const url of urlsOf(attr[1])) if (!brandPaths.has(url)) errors.push(`${rel}: logo ${url} is not an official logo file`);
    }
  }
  for (const m of raw.matchAll(/<link rel="(?:icon|apple-touch-icon)" href="([^"]+)"/g)) {
    if (!brandPaths.has(m[1])) errors.push(`${rel}: icon ${m[1]} is not an official logo file`);
  }
  const ogImage = (raw.match(/<meta property="og:image" content="([^"]+)"/) || [])[1];
  if (!ogImage || !brandPaths.has(urlsOf(ogImage)[0])) errors.push(`${rel}: og:image ${ogImage ?? '(none)'} is not generated by tools/brand-assets.mjs`);

  // Headings
  const headings = [...body.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  const h1 = headings.filter((h) => h === 1).length;
  if (h1 !== 1) errors.push(`${rel}: ${h1} <h1> elements`);
  let previous = 0;
  for (const level of headings) {
    if (previous && level > previous + 1) errors.push(`${rel}: heading jumps from h${previous} to h${level}`);
    previous = level;
  }

  // Duplicate ids
  const seen = new Set();
  for (const m of raw.matchAll(/\sid="([^"]+)"/g)) {
    if (seen.has(m[1])) errors.push(`${rel}: duplicate id "${m[1]}"`);
    seen.add(m[1]);
  }

  // Meta
  const title = (raw.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const description = (raw.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const noindex = /<meta name="robots" content="noindex"/.test(raw);
  const canonical = (raw.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
  if (!title) errors.push(`${rel}: missing <title>`);
  if (title.length > 65) warnings.push(`${rel}: title is ${title.length} characters`);
  if (!noindex && (description.length < 70 || description.length > 165)) warnings.push(`${rel}: description is ${description.length} characters`);
  if (!noindex && !canonical) errors.push(`${rel}: missing canonical`);
  if (!/<html lang="/.test(raw)) errors.push(`${rel}: missing lang`);
  pagesMeta.push({ rel, title, description, noindex, canonical });

  // Images
  for (const m of body.matchAll(/<img\s[^>]*>/g)) {
    const tag = m[0];
    if (!/\salt="/.test(tag)) errors.push(`${rel}: <img> without alt`);
    if (!/\swidth="/.test(tag) || !/\sheight="/.test(tag)) errors.push(`${rel}: <img> without width/height`);
  }

  // Videos
  for (const m of raw.matchAll(/(<video\b[^>]*>)([\s\S]*?)<\/video>/g)) {
    if (!/\scontrols\b/.test(m[1]) || !/\spreload="none"/.test(m[1])) errors.push(`${rel}: <video> without controls or preload="none"`);
    if (/\sautoplay\b/.test(m[1])) errors.push(`${rel}: <video> starts by itself`);
    if (!/<track kind="captions" src="[^"]+" srclang="[^"]+"/.test(m[2])) errors.push(`${rel}: <video> without captions`);
  }

  // JSON-LD
  for (const m of raw.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let data;
    try { data = JSON.parse(m[1]); } catch { errors.push(`${rel}: invalid JSON-LD`); continue; }
    if (data['@type'] === 'Organization' && !brandPaths.has(urlsOf(String(data.logo ?? ''))[0])) errors.push(`${rel}: Organization logo ${data.logo} is not an official logo file`);
  }

  // Placeholder text and banned phrases
  const text = body.replace(/<[^>]+>/g, ' ');
  for (const pattern of [/lorem ipsum/i, /\bTODO\b/, /\bTBD\b/, /coming soon/i, /illustrative/i, /bias-free/i, /SOC 2 (Type|certified)/i, /undefined|\[object Object\]|NaN/]) {
    const hit = text.match(pattern);
    if (hit) errors.push(`${rel}: suspicious text "${hit[0]}"`);
  }
}

// Unique titles / descriptions
for (const key of ['title', 'description']) {
  const map = new Map();
  for (const p of pagesMeta) {
    if (map.has(p[key])) errors.push(`duplicate ${key}: ${p.rel} and ${map.get(p[key])}`);
    map.set(p[key], p.rel);
  }
}

// Sitemap coverage
const sitemap = await readFile(path.join(OUT, 'sitemap.xml'), 'utf8');
for (const p of pagesMeta) {
  if (p.noindex) continue;
  if (!sitemap.includes(`<loc>${p.canonical}</loc>`)) errors.push(`${p.rel}: not in sitemap.xml`);
}

for (const w of warnings) console.log('warn  ' + w);
for (const e of errors) console.log('ERROR ' + e);
console.log(`checked ${files.length} files, ${pagesMeta.length} pages: ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
