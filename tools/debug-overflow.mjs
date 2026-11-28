// Debug helper: list elements that make the page wider than the viewport, and axe violations.
// node tools/debug-overflow.mjs <pathsCsv> [width=320] [axePathsCsv]
import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const base = 'http://localhost:4321';
const width = Number(process.argv[3] || 320);
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width, height: 800 } });
const page = await context.newPage();
for (const p of process.argv[2].split(',').filter(Boolean)) {
  await page.goto(base + p);
  const offenders = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const clipped = (el) => { for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) { if (/(auto|hidden|clip|scroll)/.test(getComputedStyle(a).overflowX)) return true; } return false; };
    return Array.from(document.querySelectorAll('body *')).filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.right > vw + 1 && !clipped(el) && getComputedStyle(el).position !== 'fixed'; })
      .slice(0, 10).map((el) => `${el.tagName.toLowerCase()}.${typeof el.className === 'string' ? el.className.slice(0, 40) : ''} right=${Math.round(el.getBoundingClientRect().right)} w=${Math.round(el.getBoundingClientRect().width)}`);
  });
  console.log(p, `@${width}`, offenders);
}
const ctx2 = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const page2 = await ctx2.newPage();
for (const p of (process.argv[4] || '').split(',').filter(Boolean)) {
  await page2.goto(base + p, { waitUntil: 'networkidle' });
  const r = await new AxeBuilder({ page: page2 }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
  for (const v of r.violations) console.log(p, 'AXE', v.id, v.impact, '|', v.help, '|', v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' ; '));
}
await browser.close();
