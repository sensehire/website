// Match the layout evidence in the original audit. Run against a local preview.
import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { sitePaths } from '../tests/helpers.mjs';
const out = new URL('../project-docs/redesign/' + (process.argv[2] || 'after') + '/', import.meta.url);
const browser = await chromium.launch();
const rows = [];
try {
  for (const [width,height] of [[390,844],[1440,900]]) {
    const page = await browser.newPage({
      viewport:{width,height}, reducedMotion:'reduce', colorScheme:'light',
    });
    for (const path of sitePaths()) {
      await page.goto('http://localhost:4321' + path);
      rows.push({ path, width, height, ...await page.evaluate(async () => {
        await document.fonts.ready;
        const main = document.querySelector('main');
        const top = selector => {
          const target = main.querySelector(selector);
          return target ? Math.round(target.getBoundingClientRect().top + scrollY) : null;
        };
        const list = main.querySelector('[role=tablist]');
        return {
          docHeight: document.documentElement.scrollHeight,
          mainWords: main.innerText.trim().split(/\s+/).length,
          sections: main.querySelectorAll(':scope > section').length,
          firstShotY:top('.shot img'),
          tabListWidth:list?.clientWidth, tabListScrollWidth:list?.scrollWidth,
          pricingY:top('.decision-price'), formY:top('[data-lead-form]'), submitY:top('button[type=submit]'),
          overflow:document.documentElement.scrollWidth-innerWidth,
        };
      }) });
    }
    await page.close();
  }
  await mkdir(out, {recursive:true});
  await writeFile(new URL('layout.json',out),JSON.stringify({browser:browser.version(),rows},null,2)+'\n');
  console.table(rows.filter(r=>['/', '/contact/','/tour/'].includes(r.path)));
} finally { await browser.close(); }
