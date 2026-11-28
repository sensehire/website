// Full-page screenshots of a set of pages at a set of viewport widths.
// Usage: node tools/shots.mjs <baseUrl> <outDir> <pathsCsv> [widthsCsv] [theme=dark|light]
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const [base, outDir, pathsCsv, widthsCsv = '1440,390', theme = ''] = process.argv.slice(2);
const paths = pathsCsv.split(',');
const widths = widthsCsv.split(',').map(Number);
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
for (const width of widths) {
  const ctx = await browser.newContext({
    viewport: { width, height: width < 700 ? 844 : 900 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
    colorScheme: theme === 'light' ? 'light' : 'dark',
  });
  const page = await ctx.newPage();
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: 'networkidle' });
    // Trigger lazy/reveal content, then return to top.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(300);
    const name = (p === '/' ? 'home' : p.replace(/^\/|\/$|\.html$/g, '').replace(/\//g, '-')) + `-${width}${theme ? '-' + theme : ''}`;
    await page.screenshot({ path: `${outDir}/${name}.png`, fullPage: true });
    await page.screenshot({ path: `${outDir}/${name}-fold.png`, fullPage: false });
    console.log('shot', name);
  }
  await ctx.close();
}
await browser.close();
