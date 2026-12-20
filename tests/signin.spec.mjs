// @ts-check
import { test, expect } from '@playwright/test';
import { plansBase } from './pricing-helpers.mjs';
import AxeBuilder from '@axe-core/playwright';

// The application's sign-in address (src/site.config.mjs → app.signInUrl). Every request to it is
// answered by page.route here, so these tests never depend on the real host.
const APP = 'https://app.sensehire.ai';
const LOGIN = `${APP}/login`;
const DOWN = 'Sign-in will be back online soon';
const appPage = { status: 200, contentType: 'text/html', body: '<!doctype html><title>App</title><h1>App login</h1>' };

test.describe('sign in', () => {
  test('Sign in comes before Request a demo in the header, and every Sign in link goes to /sign-in/', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const actions = page.locator('.header-actions');
    const signIn = actions.getByRole('link', { name: 'Sign in' });
    const demo = actions.getByRole('link', { name: 'Request a demo' });
    await expect(signIn).toHaveAttribute('href', '/sign-in/');
    const a = await signIn.boundingBox();
    const b = await demo.boundingBox();
    expect(a && b && a.x + a.width <= b.x).toBe(true);
    await expect(page.locator('footer a[href="/sign-in/"]')).toHaveText('Sign in');
    await expect(page.locator('[data-drawer] .drawer__actions a').first()).toHaveAttribute('href', '/sign-in/');
  });

  test('when the application cannot be reached, the page says sign-in will be back online soon', async ({ page }) => {
    await page.route(`${APP}/**`, (route) => route.abort('namenotresolved'));
    await page.goto('/sign-in/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(DOWN);
    await expect(page.getByRole('button', { name: 'Try again' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Back to home' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'support@sensehire.ai' })).toHaveAttribute('href', 'mailto:support@sensehire.ai');
    await expect(page.getByRole('link', { name: 'Continue to sign in' })).toBeHidden();
    expect(new URL(page.url()).pathname).toBe('/sign-in/');
    expect(await page.evaluate(() => window.dataLayer)).toContainEqual({ event: 'sh_sign_in_unavailable', label: 'first', page: '/sign-in/' });
  });

  test('when the application answers, the visitor goes straight to its sign-in page', async ({ page }) => {
    await page.route(`${APP}/**`, (route) => route.fulfill(appPage));
    await page.goto('/sign-in/');
    await page.waitForURL(LOGIN);
    await expect(page.locator('h1')).toHaveText('App login');
  });

  test('Try again checks again and opens the application once it answers', async ({ page }) => {
    let up = false;
    await page.route(`${APP}/**`, (route) => (up ? route.fulfill(appPage) : route.abort('connectionrefused')));
    await page.goto('/sign-in/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(DOWN);
    up = true;
    await page.getByRole('button', { name: 'Try again' }).click();
    await page.waitForURL(LOGIN);
  });

  test('Try again while it is still down keeps keyboard focus on the button', async ({ page }) => {
    await page.route(`${APP}/**`, (route) => route.abort('connectionrefused'));
    await page.goto('/sign-in/');
    const retry = page.getByRole('button', { name: 'Try again' });
    await retry.click();
    await expect(retry).toBeFocused();
    const labels = await page.evaluate(() => window.dataLayer.filter((e) => e.event === 'sh_sign_in_unavailable').map((e) => e.label));
    expect(labels).toEqual(['first', 'retry']);
  });

  test('a check that gets no answer gives up after the timeout', async ({ page }) => {
    await page.route('**/sign-in/', async (route) => {
      const response = await route.fetch();
      const body = (await response.text()).replace(/data-signin-timeout="\d+"/, 'data-signin-timeout="500"');
      await route.fulfill({ response, body });
    });
    await page.route(`${APP}/**`, () => { /* never answers */ });
    await page.goto('/sign-in/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(DOWN, { timeout: 5000 });
  });

  test('only the sign-in page may contact the application', async ({ request }) => {
    const csp = async (path) => ((await (await request.get(path)).text()).match(/connect-src ([^;"]*)/) || [])[1];
    expect(await csp('/sign-in/')).toBe(`'self' ${APP}`);
    expect(await csp('/')).toBe("'self'");
    expect(await csp('/pricing/')).toBe(`'self' ${new URL(plansBase).origin}`);
  });

  test('without JavaScript the page offers the direct link and the note', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/sign-in/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Sign in');
    await expect(page.getByRole('link', { name: 'Continue to sign in' })).toHaveAttribute('href', LOGIN);
    await expect(page.getByText('temporarily unavailable and will be back online soon')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Try again' })).toBeHidden();
    await context.close();
  });

  for (const theme of ['light', 'dark']) {
    test(`axe (${theme}): the "back online soon" state`, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== 'chromium', 'axe runs once, in Chromium');
      await page.addInitScript((value) => { try { localStorage.setItem('sensehire-site-theme', value); } catch { /* ignore */ } }, theme);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.route(`${APP}/**`, (route) => route.abort('namenotresolved'));
      await page.goto('/sign-in/');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(DOWN);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
      expect(results.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} × ${v.nodes[0].target.join(' ')}`)).toEqual([]);
    });
  }
});
