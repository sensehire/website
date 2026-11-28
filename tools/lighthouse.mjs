// Lighthouse lab runs for a list of pages, mobile + desktop.
// Usage: node tools/lighthouse.mjs [baseUrl=http://localhost:4321] [pathsCsv=/] [outJson=.lighthouse/summary.json]
// These are LAB measurements on this machine (simulated throttling), not real-user field data.
import lighthouse from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import * as chromeLauncher from 'chrome-launcher';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const [base = 'http://localhost:4321', pathsCsv = '/', outJson = '.lighthouse/summary.json'] = process.argv.slice(2);
const paths = pathsCsv.split(',');
await mkdir(path.dirname(outJson), { recursive: true });

const chrome = await chromeLauncher.launch({ chromeFlags: ['--headless=new', '--no-first-run'] });
const rows = [];
try {
  for (const p of paths) {
    for (const mode of ['mobile', 'desktop']) {
      const result = await lighthouse(base + p, { port: chrome.port, output: 'json', logLevel: 'error' },
        mode === 'desktop' ? desktopConfig : undefined);
      const { categories: c, audits: a } = result.lhr;
      const row = {
        path: p, mode,
        performance: Math.round(c.performance.score * 100),
        accessibility: Math.round(c.accessibility.score * 100),
        bestPractices: Math.round(c['best-practices'].score * 100),
        seo: Math.round(c.seo.score * 100),
        lcpMs: Math.round(a['largest-contentful-paint'].numericValue),
        cls: Number(a['cumulative-layout-shift'].numericValue.toFixed(3)),
        tbtMs: Math.round(a['total-blocking-time'].numericValue),
        fcpMs: Math.round(a['first-contentful-paint'].numericValue),
        siMs: Math.round(a['speed-index'].numericValue),
        bytes: Math.round(a['total-byte-weight'].numericValue),
        failed: Object.values(a).filter(x => x.score !== null && x.score < 0.9 && x.scoreDisplayMode === 'binary').map(x => x.id),
      };
      rows.push(row);
      console.log(`${p.padEnd(34)} ${mode.padEnd(8)} perf ${row.performance} a11y ${row.accessibility} bp ${row.bestPractices} seo ${row.seo}  LCP ${row.lcpMs}ms CLS ${row.cls} TBT ${row.tbtMs}ms  ${(row.bytes / 1024).toFixed(0)}KB`);
      if (row.failed.length) console.log('   failed:', row.failed.join(', '));
    }
  }
} finally {
  await chrome.kill();
}
await writeFile(outJson, JSON.stringify({ base, generatedAt: new Date().toISOString(), rows }, null, 2));
console.log('wrote', outJson);
