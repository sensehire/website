// @ts-check
import { test, expect } from '@playwright/test';

// The company logo comes only from the official files (src/static/images/SenseHire_logo.png and
// S_logo.png) through tools/brand-assets.mjs. tools/check-site.mjs verifies the file hashes; these
// tests check what a browser actually loads.
test.describe('brand', () => {
  test('the official wordmark loads in the header and the footer', async ({ page }) => {
    await page.goto('/');
    for (const where of ['header', 'footer']) {
      const img = page.locator(`${where} .brand img`);
      await expect(img).toHaveAttribute('src', '/assets/img/brand/sensehire-logo-195.png');
      await expect(img).toHaveAttribute('srcset', '/assets/img/brand/sensehire-logo-195.png 195w, /assets/img/brand/sensehire-logo-390.png 390w, /assets/img/brand/sensehire-logo-585.png 585w');
      await expect(img).toHaveAttribute('sizes', 'min(60vw, 16rem)');
      await expect(img).toHaveCSS('width', '256px');
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el) => el.complete && el.naturalWidth > 0)).toBe(true);
      expect(await img.evaluate((el) => new URL(el.currentSrc).pathname.startsWith('/assets/img/brand/sensehire-logo-'))).toBe(true);
    }
  });

  test('icons, the social image and the Organization logo are official files that load', async ({ page, request }) => {
    await page.goto('/');
    const icons = await page.locator('link[rel="icon"], link[rel="apple-touch-icon"]').evaluateAll((links) => links.map((l) => l.getAttribute('href')));
    expect(icons).toEqual(['/favicon.ico', '/assets/img/brand/sensehire-mark-192.png', '/assets/img/brand/apple-touch-icon.png']);
    const og = await page.locator('meta[property="og:image"]').getAttribute('content');
    const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((t) => JSON.parse(t));
    const org = ld.find((d) => d['@type'] === 'Organization');
    expect(org.logo).toBe('https://sensehire.ai/assets/img/brand/sensehire-mark-512.png');
    for (const href of [...icons, new URL(String(og)).pathname, new URL(org.logo).pathname]) {
      const response = await request.get(href);
      expect(response.status(), href).toBe(200);
      expect(response.headers()['content-type'], href).toMatch(/^image\//);
    }
  });

  test('the footer links to the official social profiles, which are also the Organization sameAs', async ({ page }) => {
    await page.goto('/');
    const links = await page.locator('.footer-social a').evaluateAll((as) => as.map((a) => [a.getAttribute('aria-label'), a.getAttribute('href')]));
    expect(links).toEqual([
      ['SenseHire on LinkedIn', 'https://www.linkedin.com/company/sensehire'],
      ['SenseHire on YouTube', 'https://www.youtube.com/@sensehire'],
      ['SenseHire on X', 'https://x.com/sensehire'],
      ['SenseHire on Facebook', 'https://www.facebook.com/sensehire/'],
      ['SenseHire on Instagram', 'https://www.instagram.com/sensehire'],
    ]);
    const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((t) => JSON.parse(t));
    expect(ld.find((d) => d['@type'] === 'Organization').sameAs).toEqual(links.map(([, href]) => href));
  });

  test('unofficial logo files are no longer published', async ({ request }) => {
    for (const href of ['/assets/img/sensehire-wordmark.svg', '/assets/img/logo-mark.svg', '/assets/img/favicon.svg', '/assets/img/logo-512.png']) {
      expect((await request.get(href)).status(), href).toBe(404);
    }
    // The official files stay at the addresses the previous site published.
    for (const href of ['/images/SenseHire_logo.png', '/images/S_logo.png']) {
      expect((await request.get(href)).status(), href).toBe(200);
    }
  });
});
