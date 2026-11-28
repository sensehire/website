// @ts-check
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { sitePaths } from './helpers.mjs';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

for (const theme of ['light', 'dark']) {
  for (const path of [...sitePaths(), '/404.html']) {
    test(`axe (${theme}): ${path}`, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== 'chromium', 'axe runs once, in Chromium');
      await page.addInitScript((value) => { try { localStorage.setItem('sensehire-site-theme', value); } catch { /* ignore */ } }, theme);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path, { waitUntil: 'networkidle' });
      const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
      const summary = results.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} × ${v.nodes[0].target.join(' ')}`);
      expect(summary).toEqual([]);
    });
  }
}

test('reduced motion: reveal content is visible without scrolling', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const hidden = await page.evaluate(() => Array.from(document.querySelectorAll('[data-reveal]')).filter((el) => getComputedStyle(el).opacity !== '1').length);
  expect(hidden).toBe(0);
});

test('without JavaScript the content, navigation links and tab panels are all present', async ({ browser }, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium');
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('#hero-panel-report')).toBeVisible();
  await expect(page.locator('.site-footer').getByRole('link', { name: 'Pricing' })).toBeVisible();
  const hidden = await page.evaluate(() => Array.from(document.querySelectorAll('[data-reveal]')).filter((el) => getComputedStyle(el).opacity !== '1').length);
  expect(hidden).toBe(0);
  await context.close();
});
