/**
 * Run after build and serve: node tools/review.mjs [--base http://localhost:4321] [--out dir|file.json]
 * Read-only on the website. Reports contain local paths and selectors, never form values,
 * console text, query strings, cookies, stack traces or the contents of the pages.
 */
import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: {
  base: { type: 'string', default: 'http://localhost:4321' },
  out: { type: 'string', default: fileURLToPath(new URL('../project-docs/redesign/after', import.meta.url)) },
} });
const origin = new URL(values.base).origin;
const output = resolve(values.out.endsWith('.json') ? values.out : join(values.out, 'review.json'));
const widths = [320, 360, 375, 390, 430, 510, 640, 720, 721, 768, 800, 900, 970, 1024, 1040, 1080, 1280, 1440, 1920, 2560];
const height = 900;
const issues = new Map();
const assets = new Set();
const links = new Set();
const ids = new Map();
const totals = { layouts: 0, images: 0, tabs: 0, menus: 0, viewers: 0 };
let browserVersion, routes;

function issue(route, width, type, target = '') {
  const key = JSON.stringify([route, type, target]);
  if (!issues.has(key)) issues.set(key, { route, type, target, widths: [] });
  const entry = issues.get(key);
  if (width && !entry.widths.includes(width)) entry.widths.push(width);
}

// Runs in Chromium once per page. Include lazy images and every alternative source
// in <picture>, even when that particular format isn't selected at any tested width.
function inventory(canonical) {
  const local = (value) => {
    const url = new URL(value, document.baseURI);
    return [location.origin, canonical].includes(url.origin) ? url.pathname + url.hash : null;
  };
  const sources = [...document.querySelectorAll('img[src], script[src], source[src], video[src], audio[src]')].map(el => el.src);
  for (const button of document.querySelectorAll('[data-full]')) sources.push(button.dataset.full);
  for (const el of document.querySelectorAll('link[rel~=stylesheet], link[rel~=icon], link[rel=apple-touch-icon], link[rel=preload][href]')) {
    sources.push(el.href);
  }
  for (const el of document.querySelectorAll('[srcset], [imagesrcset]')) {
    const set = el.getAttribute('srcset') || el.getAttribute('imagesrcset') || '';
    for (const part of set.split(',')) sources.push(part.trim().split(/\s+/)[0]);
  }
  for (const el of document.querySelectorAll('meta[property="og:image"], meta[name="twitter:image"]')) sources.push(el.content);
  // CSS backgrounds and font faces can be inactive at the current breakpoint.
  for (const sheet of document.styleSheets) {
    if (sheet.href && new URL(sheet.href).origin !== location.origin) continue;
    for (const rule of sheet.cssRules) {
      for (const match of rule.cssText.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
        sources.push(new URL(match[1], sheet.href || location.href).href);
      }
    }
  }
  for (const img of document.images) img.loading = 'eager';
  return {
    ids: [...document.querySelectorAll('[id]')].map(el => el.id),
    links: [...document.querySelectorAll('a[href]')].map(el => local(el.href)).filter(Boolean),
    assets: sources.map(local).filter(Boolean).map(path => path.split('#')[0]),
    css: [...document.querySelectorAll('link[rel~=stylesheet]')].some(el =>
      new URL(el.href).origin === location.origin && el.sheet?.cssRules.length),
    js: !!document.querySelector('script[src]') && typeof window.shTrack === 'function',
  };
}

// Check the actual text fragments, controls and images, including within overflow:clip
// and overflow:hidden. Scrollable tables and tab strips are allowed to have wider content.
async function inspect() {
  const findings = [];
  const label = el => el.id ? '#' + el.id : el.localName + (el.classList.length ? '.' + el.classList[0] : '');
  const fail = (type, target) => findings.push([type, target]);
  const frame = () => new Promise(done => requestAnimationFrame(done));
  await frame();
  await document.fonts.ready;
  // An empty placeholder inside a closed viewer has no URL until its trigger runs.
  const images = [...document.images].filter(img => img.src || img.currentSrc || !img.closest('dialog:not([open])'));
  await Promise.all(images.map(async img => {
    const decoded = await img.decode().then(() => true, () => false);
    if (decoded && img.complete && img.naturalWidth) return;
    const url = new URL(img.currentSrc || img.src, location.href);
    fail('image', url.origin === location.origin ? url.pathname : label(img));
  }));
  await frame();
  if (getComputedStyle(document.documentElement).scrollBehavior === 'smooth') fail('reduced-motion', 'scroll');
  for (const animation of document.getAnimations()) {
    if (animation.playState === 'running' && animation.effect?.getComputedTiming().activeDuration > 50) {
      fail('reduced-motion', label(animation.effect.target));
    }
  }
  const root = document.documentElement;
  const viewport = () => {
    if (root.scrollWidth > root.clientWidth) fail('document-overflow', 'html');
  };
  const clipping = /^(hidden|clip)$/;
  const scrolling = /^(auto|scroll)$/;
  function check(scope) {
    viewport();
    const bounds = new Map();
    const range = document.createRange();
    function test(element, box, parent) {
      if (!box.width || !box.height) return;
      let x = true, y = true;
      for (let el = parent; el && (x || y); el = el.parentElement) {
        if (!bounds.has(el)) {
          const style = getComputedStyle(el);
          bounds.set(el, { box: el.getBoundingClientRect(), ox: style.overflowX, oy: style.overflowY });
        }
        const { box: limit, ox, oy } = bounds.get(el);
        if (scrolling.test(ox)) x = false;
        if (scrolling.test(oy)) y = false;
        if (x && (box.left < limit.left - 2 || box.right > limit.right + 2)
            && (clipping.test(ox) || el.matches('.card, button, .btn, .mega__link, .tabs__panel, .transcript, .plan'))) {
          fail(clipping.test(ox) ? 'clipped-x' : 'container-overflow', label(element) + ' in ' + label(el));
          x = false;
        }
        if (y && clipping.test(oy) && (box.top < limit.top - 2 || box.bottom > limit.bottom + 2)) {
          fail('clipped-y', label(element) + ' in ' + label(el));
          y = false;
        }
      }
      if (x && (box.left < -2 || box.right > root.clientWidth + 2)) fail('offscreen-x', label(element));
    }
    for (const el of [scope, ...scope.querySelectorAll('*')]) {
      if (!el.getClientRects().length || el.closest('.sr-only, .skip-link, [aria-hidden=true]')) continue;
      if (!el.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
      if (el.matches('img, input, select, textarea, button, video, a[href]')) {
        for (const rect of el.getClientRects()) test(el, rect, el.parentElement);
      }
      for (const child of el.childNodes) {
        if (child.nodeType !== Node.TEXT_NODE || !child.textContent.trim()) continue;
        range.selectNodeContents(child);
        for (const rect of range.getClientRects()) test(el, rect, el);
      }
    }
  }
  check(document.body);
  let tabs = 0, menus = 0, viewers = 0;
  const preview = document.getElementById('preview');
  if (preview) {
    const steps = [...preview.querySelectorAll('[data-step]')];
    const next = preview.querySelector('[data-next]');
    const back = preview.querySelector('[data-back]');
    for (const step of steps) {
      if (!step.getClientRects().length) fail('preview-step', label(step));
      check(preview);
      next.click();
      await frame();
    }
    if (!preview.querySelector('#hero-tab-report[aria-selected=true]')) fail('preview-report', label(preview));
    preview.querySelector('#hero-tab-interview')?.click();
    for (let index = 1; index < steps.length; index++) back.click();
    window.scrollTo(0, 0);
  }
  const annual = document.querySelector('[data-billing-toggle] [value=annual]');
  if (annual) {
    annual.click();
    if (annual.getAttribute('aria-pressed') !== 'true') fail('billing-toggle', label(annual));
    for (const plan of document.querySelectorAll('.plan')) check(plan);
    document.querySelector('[data-billing-toggle] [value=monthly]')?.click();
  }
  for (const section of document.querySelectorAll('[data-tabs]')) {
    const start = section.querySelector('[aria-selected=true]');
    for (const tab of section.querySelectorAll('[role=tab]')) {
      tab.click();
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      if (!panel?.getClientRects().length || tab.getAttribute('aria-selected') !== 'true') fail('tab', label(tab));
      else { await frame(); check(panel); tabs++; }
    }
    start?.click();
  }
  for (const details of document.querySelectorAll('main details:not([open])')) {
    details.open = true;
    check(details);
    details.open = false;
  }
  const enlarge = [...document.querySelectorAll('[data-full]')].find(button => button.getClientRects().length);
  if (enlarge) {
    enlarge.click();
    const viewer = document.querySelector('dialog.viewer[open]');
    const img = viewer?.querySelector('img');
    if (!img) fail('viewer', label(enlarge));
    else {
      const decoded = await img.decode().then(() => true, () => false);
      if (!decoded || !img.naturalWidth || !img.getClientRects().length) fail('viewer-image', label(enlarge));
      check(viewer);
      const [zoom, close] = viewer.querySelectorAll('button');
      zoom.click();
      if (!viewer.querySelector('.zoomed')) fail('viewer-zoom', label(enlarge));
      check(viewer);
      close.click();
      if (viewer.open) fail('viewer-close', label(enlarge));
      viewers++;
    }
  }
  if (location.pathname === '/') {
    for (const control of document.querySelectorAll('.nav-trigger, [data-drawer-toggle]')) {
      if (!control.getClientRects().length) continue;
      control.click();
      const menu = document.getElementById(control.getAttribute('aria-controls'));
      if (!menu?.getClientRects().length || control.getAttribute('aria-expanded') !== 'true') fail('menu', label(control));
      else {
        for (const details of menu.querySelectorAll('details')) details.open = true;
        await frame();
        check(menu);
        menus++;
      }
      control.click();
    }
  }
  return { findings, images: images.length, tabs, menus, viewers };
}

async function review() {
  const sitemap = await fetch(origin + '/sitemap.xml', { signal: AbortSignal.timeout(10000) });
  if (!sitemap.ok) throw new Error('sitemap');
  const urls = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]));
  routes = [...new Set(urls.map(url => url.pathname))];
  if (!routes.length) throw new Error('empty sitemap');
  const browser = await chromium.launch();
  try {
    browserVersion = browser.version();
    const context = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: widths[0], height } });
    const localPath = value => value?.startsWith(origin + '/') ? new URL(value).pathname : '';
    for (const route of routes) {
      const page = await context.newPage();
      let width = widths[0];
      page.on('pageerror', () => issue(route, width, 'page-error'));
      page.on('console', msg => {
        if (!['warning', 'error'].includes(msg.type())) return;
        const { url, lineNumber } = msg.location();
        issue(route, width, 'console-' + msg.type(), localPath(url) + ':' + (lineNumber + 1));
      });
      page.on('response', res => {
        if (res.status() >= 400) issue(route, width, 'http-' + res.status(), localPath(res.url()));
      });
      page.on('requestfailed', req => issue(route, width, req.resourceType() + '-load', localPath(req.url())));
      try {
        const response = await page.goto(origin + route, { timeout: 15000 });
        if (response?.status() !== 200 || localPath(page.url()) !== route) issue(route, width, 'navigation');
        const data = await page.evaluate(inventory, urls[0].origin);
        ids.set(route, new Set(data.ids));
        for (const url of data.links) links.add(url);
        for (const url of data.assets) assets.add(url);
        if (!data.css) issue(route, width, 'stylesheet');
        if (!data.js) issue(route, width, 'javascript');
        for (width of widths) {
          await page.setViewportSize({ width, height });
          const result = await page.evaluate(inspect);
          for (const [type, target] of result.findings) issue(route, width, type, target);
          totals.layouts++;
          totals.images += result.images;
          totals.tabs += result.tabs;
          totals.menus += result.menus;
          totals.viewers += result.viewers;
        }
      } catch (error) {
        issue(route, width, 'inspection-' + error.name);
      } finally {
        await page.close();
      }
    }
    // A local HEAD request covers all unselected responsive sources and non-indexed
    // destinations such as sign-in, without invoking the sign-in script or contacting the app.
    const extra = new Set(assets);
    for (const href of links) {
      const [path, hash] = href.split('#');
      if (!ids.has(path)) extra.add(path);
      if (hash && !ids.get(path)?.has(decodeURIComponent(hash))) issue(path, null, 'missing-anchor', '#' + hash);
    }
    for (const path of extra) {
      const response = await context.request.head(origin + path, { maxRedirects: 0, timeout: 5000 }).catch(() => null);
      if (!response?.ok()) issue(path, null, assets.has(path) ? 'missing-asset' : 'broken-link');
      await response?.dispose();
    }
  } finally {
    await browser.close();
  }
}

await review().catch(error => issue('/', null, 'review-' + error.name));
const findings = [...issues.values()];
const warnings = findings.filter(entry => entry.type === 'console-warning').length;
const errors = findings.length - warnings;
const report = {
  timestamp: new Date().toISOString(), chromium: browserVersion, reducedMotion: true, widths, height, routes,
  ...totals, assets: assets.size, internalLinks: links.size, anchors: [...links].filter(u => u.includes('#')).length,
  errors, warnings, findings,
};
await mkdir(dirname(output), { recursive: true });
await writeFile(output, JSON.stringify(report, null, 2) + '\n');
console.log(`Reviewed ${totals.layouts} layouts, ${assets.size} assets, ${links.size} internal targets. ${errors} errors, ${warnings} warnings.`);
if (errors) process.exitCode = 1;
