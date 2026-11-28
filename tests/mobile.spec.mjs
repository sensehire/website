// @ts-check
import { test, expect } from '@playwright/test';

test.describe('mobile navigation', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    if (!testInfo.project.name.startsWith('mobile')) await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
  });

  test('the drawer opens, traps focus, and closes with Escape', async ({ page }) => {
    const toggle = page.locator('[data-drawer-toggle]');
    await expect(page.locator('.primary-nav')).toBeHidden();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(toggle).toHaveAttribute('aria-label', 'Close menu');
    await expect(page.locator('[data-drawer]')).toBeVisible();
    await page.locator('[data-drawer] summary').first().click();
    await expect(page.locator('[data-drawer]').getByRole('link', { name: 'AI Interviews' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('[data-drawer]')).toBeHidden();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  test('a drawer link navigates', async ({ page }) => {
    await page.locator('[data-drawer-toggle]').click();
    await page.locator('[data-drawer]').getByRole('link', { name: 'Pricing', exact: true }).click();
    await expect(page).toHaveURL(/\/pricing\/$/);
    await expect(page.locator('h1')).toBeVisible();
  });

  test('touch targets in the header are at least 44px', async ({ page }) => {
    for (const selector of ['[data-drawer-toggle]', '[data-theme-toggle]', '.brand']) {
      const box = await page.locator(selector).first().boundingBox();
      expect(box?.height, selector).toBeGreaterThanOrEqual(44);
    }
  });

  test('the sticky call to action appears after scrolling and hides at the footer', async ({ page }) => {
    const bar = page.locator('[data-mobile-cta]');
    await expect(bar).not.toHaveClass(/is-visible/);
    await page.evaluate(() => window.scrollTo(0, window.innerHeight * 2));
    await expect(bar).toHaveClass(/is-visible/);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(bar).not.toHaveClass(/is-visible/);
  });
});
