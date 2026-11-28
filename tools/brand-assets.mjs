// @ts-check
/**
 * Every logo file the site publishes is derived here from the two official logo files, which are
 * never edited:
 *   src/static/images/SenseHire_logo.png   wordmark, 2048×252, transparent
 *   src/static/images/S_logo.png           S mark, 2048×1280, transparent
 *
 * The derivatives are resized copies; the square ones also place the mark, unchanged, on a square
 * canvas. Nothing is recoloured, cropped, redrawn or filtered, and no other logo file is used.
 *
 *   src/static/assets/img/brand/sensehire-logo-{195,390,585}.png  header and footer (1×, 2×, 3×)
 *   src/static/assets/img/brand/sensehire-mark-{192,512}.png      square icon; 512 is the Organization logo
 *   src/static/assets/img/brand/apple-touch-icon.png              180×180 on white (iOS turns transparency black)
 *   src/static/favicon.ico                                         16, 32 and 48 px
 *   src/static/assets/img/og-default.png                           1200×630 social sharing card
 *   src/content/brand.json   hashes of the sources and of every output; tools/check-site.mjs fails
 *                            the build if a published logo file does not match it
 *
 *   node tools/brand-assets.mjs        (npm run brand-assets)
 */
import sharp from 'sharp';
import { chromium } from '@playwright/test';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const STATIC = path.join(ROOT, 'src/static');
const SOURCES = { wordmark: 'images/SenseHire_logo.png', mark: 'images/S_logo.png' };
const BRAND = 'assets/img/brand';
const PNG = /** @type {const} */ ({ compressionLevel: 9, adaptiveFiltering: true, palette: false });

const sha256 = (/** @type {Buffer} */ buf) => createHash('sha256').update(buf).digest('hex');
const wordmark = await readFile(path.join(STATIC, SOURCES.wordmark));
const mark = await readFile(path.join(STATIC, SOURCES.mark));

/** @type {Record<string, { sha256: string, bytes: number, width?: number, height?: number }>} */
const outputs = {};

/** @param {string} rel @param {Buffer} buf */
async function save(rel, buf) {
  const file = path.join(STATIC, rel);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, buf);
  const entry = { sha256: sha256(buf), bytes: buf.length };
  if (rel.endsWith('.png')) {
    const meta = await sharp(buf).metadata();
    Object.assign(entry, { width: meta.width, height: meta.height });
  }
  outputs[rel] = entry;
  console.log(`wrote ${rel} ${entry.width ? `${entry.width}×${entry.height} ` : ''}${(buf.length / 1024).toFixed(1)} KB`);
}

// 1. Wordmark for the header and footer: 195×24 CSS pixels at 1×, 2× and 3×.
for (const width of [195, 390, 585]) {
  await save(`${BRAND}/sensehire-logo-${width}.png`, await sharp(wordmark).resize({ width, kernel: 'lanczos3' }).png(PNG).toBuffer());
}

/**
 * The S mark, unchanged, centred on a square canvas.
 * @param {number} side canvas size in pixels
 * @param {number} share the mark's width as a share of the side
 * @param {string} [background] solid background colour; transparent when omitted
 */
async function squareMark(side, share, background) {
  const width = Math.round(side * share);
  const { data, info } = await sharp(mark).resize({ width, kernel: 'lanczos3' }).png().toBuffer({ resolveWithObject: true });
  const left = Math.floor((side - info.width) / 2);
  const top = Math.floor((side - info.height) / 2);
  let image = sharp(data).extend({
    left, right: side - info.width - left, top, bottom: side - info.height - top,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  });
  if (background) image = sharp(await image.png().toBuffer()).flatten({ background });
  return image.png(PNG).toBuffer();
}

// 2. Square icons.
await save(`${BRAND}/sensehire-mark-192.png`, await squareMark(192, 0.9));
await save(`${BRAND}/sensehire-mark-512.png`, await squareMark(512, 0.9));
await save(`${BRAND}/apple-touch-icon.png`, await squareMark(180, 0.84, '#ffffff'));

// 3. favicon.ico with PNG-compressed 16, 32 and 48 px images (the mark at full width).
/** @param {{ size: number, data: Buffer }[]} images */
function ico(images) {
  const head = Buffer.alloc(6);
  head.writeUInt16LE(0, 0); // reserved
  head.writeUInt16LE(1, 2); // type: icon
  head.writeUInt16LE(images.length, 4);
  let offset = 6 + 16 * images.length;
  const entries = images.map(({ size, data }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt16LE(1, 4); // colour planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    return entry;
  });
  return Buffer.concat([head, ...entries, ...images.map((image) => image.data)]);
}
const icoImages = [];
for (const size of [16, 32, 48]) icoImages.push({ size, data: await squareMark(size, 1) });
await save('favicon.ico', ico(icoImages));

// 4. Social sharing card. Rendered from data URIs, so no server is needed.
const dataUri = (/** @type {Buffer} */ buf, /** @type {string} */ type) => `data:${type};base64,${buf.toString('base64')}`;
const LOGO_H = 44;
const cardLogo = await sharp(wordmark).resize({ height: LOGO_H, kernel: 'lanczos3' }).png(PNG).toBuffer();
const cardLogoW = (await sharp(cardLogo).metadata()).width;
const font = await readFile(path.join(STATIC, 'assets/fonts/inter-var-latin.woff2'));
const shot = await readFile(path.join(STATIC, 'assets/img/product/interview-room-focus-1000.webp'));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(`<!doctype html><html><head><style>
  @font-face{font-family:Inter;font-weight:100 900;src:url('${dataUri(font, 'font/woff2')}') format('woff2')}
  *{box-sizing:border-box}html,body{margin:0;width:1200px;height:630px}
  body{font-family:Inter,sans-serif;background:#080c18;color:#f3f5fb;overflow:hidden;position:relative}
  .glow{position:absolute;inset:0;background:radial-gradient(620px 380px at 12% 8%,rgba(115,56,165,.55),transparent 70%),radial-gradient(560px 360px at 96% 96%,rgba(4,193,184,.32),transparent 70%)}
</style></head><body><div class="glow"></div>
  <div style="position:absolute;left:64px;top:52px;right:64px">
    <img src="${dataUri(cardLogo, 'image/png')}" width="${cardLogoW}" height="${LOGO_H}" alt="SenseHire" style="display:block">
    <h1 style="margin:50px 0 0;font-size:66px;line-height:1.04;letter-spacing:-0.04em;font-weight:600;max-width:640px">Interview every candidate. <span style="background:linear-gradient(120deg,#c2a0f7,#7fb4f0 50%,#3ddcd0);-webkit-background-clip:text;color:transparent">Decide on evidence.</span></h1>
    <p style="margin:26px 0 0;font-size:25px;line-height:1.4;color:#c6ccdd;max-width:560px">AI interviews, integrity checks and talent intelligence. People make the hiring decision.</p>
  </div>
  <img src="${dataUri(shot, 'image/webp')}" alt="" style="position:absolute;right:-120px;bottom:-70px;width:620px;border-radius:18px;border:1px solid rgba(255,255,255,.2);box-shadow:0 40px 90px -30px #000">
</body></html>`, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await save('assets/img/og-default.png', await page.screenshot({ type: 'png' }));
await browser.close();

// 5. Manifest for tools/check-site.mjs.
const manifest = {
  note: 'Generated by tools/brand-assets.mjs from the official logo files. Do not edit; re-run the tool.',
  sources: { [SOURCES.wordmark]: sha256(wordmark), [SOURCES.mark]: sha256(mark) },
  outputs,
};
await writeFile(path.join(ROOT, 'src/content/brand.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log('wrote src/content/brand.json');
