// @ts-check
import { test, expect } from '@playwright/test';
import { mockPricing } from './pricing-helpers.mjs';
import { sitePaths, watch } from './helpers.mjs';

const WIDTHS = [320, 375, 390, 768, 1024, 1280, 1440, 1920, 2560];

for (const path of sitePaths()) {
  test(`page loads cleanly: ${path}`, async ({ page }) => {
    if (path === '/pricing/') await mockPricing(page);
    const problems = watch(page);
    const response = await page.goto(path, { waitUntil: 'networkidle' });
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main#main')).toBeVisible();
    expect(await page.title()).toMatch(/SenseHire/);
    // Trigger lazy images, then make sure every image decoded.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); }
    });
    await page.waitForLoadState('networkidle');
    const broken = await page.evaluate(() => Array.from(document.images).filter((img) => img.complete && img.naturalWidth === 0).map((img) => img.currentSrc || img.src));
    expect(broken).toEqual([]);
    expect(problems).toEqual([]);
  });
}

test.describe('no horizontal overflow', () => {
  for (const path of ['/', '/industries/', '/platform/', '/platform/ai-interviews/', '/platform/evaluation-reports/', '/solutions/gcc/', '/pricing/', '/security/', '/tour/', '/roi-calculator/', '/contact/', '/faq/', '/legal/privacy/']) {
    test(path, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== 'chromium', 'viewport sweep runs once, in Chromium');
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path, { waitUntil: 'domcontentloaded' });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(0);
      }
    });
  }
});
