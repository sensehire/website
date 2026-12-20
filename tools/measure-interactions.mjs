// Local diagnostic only. The browser exposes rounded Event Timing durations for
// qualifying inputs. This sample does not estimate the field INP percentile.
import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';

const out = new URL('../project-docs/redesign/' + (process.argv[2] || 'after') + '/', import.meta.url);
const browser = await chromium.launch();
const rows = [];
const actions = new Map([
  ['/', ['[data-next]', '[data-next]', '[data-next]', '#hero-tab-map', '#hero-tab-interview', '[data-theme-toggle]']],
  ['/industries/', ['#industry-tab-government', '#industry-tab-finance', '#industry-tab-manufacturing', '#manufacturing summary', '#industry-tab-education', '#industry-tab-healthcare']],
  ['/tour/', ['#tour-tab-scenario', '#tour-tab-board', '#tour-tab-evidence', '#tour-tab-report', '#tour-tab-review']],
  ['/pricing/', ['[data-billing-toggle] [value=annual]', '[data-billing-toggle] [value=monthly]']],
  ['/faq/', ['.faq-search input', 'type:code', '.faq-search button', 'main details summary']],
  ['/contact/', ['[data-lead-form] button[type=submit]']],
]);

try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: width === 390 ? 844 : 900 } });
    await page.addInitScript(() => {
      window.durations = {};
      const record = list => {
        for (const entry of list.getEntries()) {
          if (entry.interactionId) {
            const id = entry.interactionId;
            window.durations[id] = Math.max(window.durations[id] || 0, entry.duration);
          }
        }
      };
      new PerformanceObserver(record).observe({type: 'event', durationThreshold: 16, buffered: true});
      new PerformanceObserver(record).observe({type: 'first-input', buffered: true});
    });
    for (const [path, steps] of actions) {
      await page.goto('http://localhost:4321' + path);
      await page.evaluate(() => document.fonts.ready);
      for (const selector of steps) {
        if (selector.startsWith('type:')) await page.keyboard.type(selector.slice(5), {delay: 85});
        else await page.locator(selector).first().click({timeout: 5000});
        // Let the browser present the updated control and deliver observer callbacks.
        await page.waitForTimeout(240);
      }
      const durationsMs = await page.evaluate(() => Object.values(window.durations));
      rows.push({ width, path, steps, durationsMs });
    }
    await page.close();
  }
  const result = {
    timestamp: new Date().toISOString(), browser: browser.version(),
    method: 'Chromium Event Timing, first input and events with a 16 ms threshold, grouped by interaction ID. Local desktop CPU, no throttle. No field data.',
    rows,
  };
  await mkdir(out, {recursive:true});
  await writeFile(new URL('interactions.json', out), JSON.stringify(result, null, 2) + '\n');
  console.log(rows.map(row => [row.path, row.width, row.durationsMs]));
} finally {
  await browser.close();
}
