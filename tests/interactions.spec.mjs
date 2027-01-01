// @ts-check
import { test, expect } from '@playwright/test';
import { staticPricing } from './pricing-helpers.mjs';

test.describe('header and mega menus', () => {
  test.beforeEach(async ({ page }) => { await page.setViewportSize({ width: 1440, height: 900 }); await page.goto('/'); });

  test('a menu opens on click, closes on Escape and returns focus', async ({ page }) => {
    const trigger = page.getByRole('button', { name: 'Platform' });
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('link', { name: /AI Interviews Structured voice/ })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(trigger).toBeFocused();
  });

  test('keyboard: Enter opens, ArrowDown moves into the menu, Tab past the end closes it', async ({ page }) => {
    const trigger = page.getByRole('button', { name: 'Solutions' });
    await trigger.focus();
    await page.keyboard.press('Enter');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('ArrowDown');
    await expect(page.locator('#menu-solutions a').first()).toBeFocused();
    await page.getByRole('button', { name: 'Trust' }).focus();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  test('only one menu is open at a time and a click outside closes it', async ({ page }) => {
    await page.getByRole('button', { name: 'Platform' }).click();
    await page.getByRole('button', { name: 'Trust' }).click();
    await expect(page.getByRole('button', { name: 'Platform' })).toHaveAttribute('aria-expanded', 'false');
    await expect(page.getByRole('button', { name: 'Trust' })).toHaveAttribute('aria-expanded', 'true');
    // Click the page below the open panel (the panel covers the top of the hero).
    await page.mouse.click(720, 870);
    await expect(page.getByRole('button', { name: 'Trust' })).toHaveAttribute('aria-expanded', 'false');
  });

  test('menu links navigate and mark the current page', async ({ page }) => {
    await page.getByRole('button', { name: 'Platform' }).click();
    await page.locator('#menu-platform').getByRole('link', { name: /Evaluation Reports/ }).click();
    await expect(page).toHaveURL(/\/platform\/evaluation-reports\/$/);
    await expect(page.locator('h1')).toContainText('report');
    await page.getByRole('button', { name: 'Platform' }).click();
    await expect(page.locator('#menu-platform a[aria-current="page"]')).toHaveCount(1);
  });

  test('skip link moves focus to main content', async ({ page, browserName }) => {
    // Safari only tabs to links with Option held, unless the user changed that system setting.
    await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
    await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#main')).toBeFocused();
  });

  test('theme toggle switches and persists', async ({ page }) => {
    const toggle = page.locator('[data-theme-toggle]');
    const before = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    await toggle.click();
    expect(await page.evaluate(() => document.documentElement.classList.contains('dark'))).toBe(!before);
    await page.reload();
    expect(await page.evaluate(() => document.documentElement.classList.contains('dark'))).toBe(!before);
    await expect(toggle).toHaveAttribute('aria-label', before ? 'Switch to dark theme' : 'Switch to light theme');
  });
});

test.describe('tabs', () => {
  test('hero tabs switch by click and by arrow keys', async ({ page }) => {
    await page.goto('/');
    const tabs = page.getByRole('tablist', { name: 'Product views' }).getByRole('tab');
    await expect(tabs).toHaveCount(3);
    await expect(page.locator('#hero-panel-interview')).toBeVisible();
    await tabs.nth(1).click();
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#hero-panel-report')).toBeVisible();
    await expect(page.locator('#hero-panel-interview')).toBeHidden();
    await page.keyboard.press('ArrowRight');
    await expect(tabs.nth(2)).toBeFocused();
    await expect(page.locator('#hero-panel-map')).toBeVisible();
    await page.keyboard.press('Home');
    await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true');
  });

  test('tour deep link selects its stop', async ({ page }) => {
    await page.goto('/tour/#evidence');
    await expect(page.getByRole('tab', { name: 'Evidence' })).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#tour-panel-evidence')).toBeVisible();
  });
});

test.describe('static pricing fallback', () => {
  test.beforeEach(async ({ page }) => staticPricing(page));
  test('shows five plans and switches between monthly and annual prices', async ({ page }) => {
    await page.goto('/pricing/');
    await expect(page.locator('.plan:visible')).toHaveCount(5);
    const growth = page.locator('#growth');
    await expect(growth.locator('.shp-amount:visible')).toHaveText('₹14,400');
    await page.getByRole('button', { name: /Annual/ }).click();
    await expect(growth.locator('.shp-amount:visible')).toHaveText('₹12,000');
    await expect(growth.locator('.plan__note:visible')).toContainText('₹1,44,000 yearly');
    await expect(growth.locator('[data-period="monthly"]').first()).toBeHidden();
    await page.getByRole('button', { name: 'Monthly' }).click();
    await expect(growth.locator('.shp-amount:visible')).toHaveText('₹14,400');
  });

  test('plan buttons carry the plan into the contact form', async ({ page }) => {
    await page.goto('/pricing/');
    await page.locator('#growth').getByRole('link', { name: 'Sign in to get started' }).click();
    await expect(page).toHaveURL(/\/contact\/\?interest=growth$/);
    await expect(page.locator('#f-interest')).toHaveValue('growth');
  });
});

test.describe('ROI calculator', () => {
  test('computes from the inputs and recomputes on change', async ({ page }) => {
    await page.goto('/roi-calculator/');
    // 200 interviews × 70% × (60 − 12) min ÷ 60 = 112 hours; × ₹1,800 = ₹2,01,600; Business plan ₹32,600.
    await expect(page.locator('[data-out="hours"]')).toHaveText('112 hours');
    await expect(page.locator('[data-out="value"]')).toHaveText('₹2,01,600');
    await expect(page.locator('[data-out="plan"]')).toHaveText('Business');
    await expect(page.locator('[data-out="planPrice"]')).toHaveText('₹32,600 a month including GST');
    await expect(page.locator('[data-out="net"]')).toHaveText('₹1,69,000');
    await page.locator('#calc-interviews').fill('1000');
    await expect(page.locator('[data-out="moved"]')).toHaveText('700');
    await expect(page.locator('[data-out="plan"]')).toHaveText('Enterprise');
    await expect(page.locator('[data-out="net"]')).toHaveText('Ask us for a quote');
  });
});

test.describe('FAQ', () => {
  test('answers expand and collapse', async ({ page }) => {
    await page.goto('/faq/');
    const item = page.locator('details.faq__item').first();
    await expect(item.locator('.faq__answer')).toBeHidden();
    await item.locator('summary').click();
    await expect(item.locator('.faq__answer')).toBeVisible();
    await item.locator('summary').press('Enter');
    await expect(item.locator('.faq__answer')).toBeHidden();
  });
});

test.describe('routing', () => {
  test('legacy URLs redirect to their new pages', async ({ page }) => {
    for (const [from, to] of [['/pricing.html', '/pricing/'], ['/features.html', '/platform/'], ['/security.html', '/security/'], ['/company.html', '/company/'], ['/contact.html', '/contact/'], ['/platform.html', '/platform/']]) {
      await page.goto(from);
      await page.waitForURL(`**${to}`);
      await expect(page.locator('h1')).toBeVisible();
    }
  });

  test('unknown URLs get the 404 page with a way back', async ({ page }) => {
    const response = await page.goto('/no-such-page/');
    expect(response?.status()).toBe(404);
    await expect(page.locator('h1')).toHaveText('This page is not here');
    await page.getByRole('main').getByRole('link', { name: 'Home' }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test('every call-to-action link on the home page resolves', async ({ page, request }) => {
    await page.goto('/');
    await expect(page.locator('.hero__copy .btn-row a')).toHaveText(['Take a tour', 'Explore hiring by industry']);
    const hrefs = await page.locator('main a[href^="/"], header a[href^="/"], footer a[href^="/"]').evaluateAll((links) => [...new Set(links.map((a) => a.getAttribute('href').split('#')[0]))]);
    expect(hrefs.length).toBeGreaterThan(20);
    for (const href of hrefs) {
      const response = await request.get(href);
      expect(response.status(), href).toBe(200);
    }
  });
});

test.describe('analytics events', () => {
  test('a CTA click pushes a provider-neutral event and sends nothing over the network', async ({ page }) => {
    const external = [];
    page.on('request', (request) => { if (!request.url().startsWith('http://localhost')) external.push(request.url()); });
    await page.goto('/');
    await page.evaluate(() => { document.addEventListener('click', (e) => { if (e.target.closest('a')) e.preventDefault(); }, true); });
    await page.locator('header').getByRole('link', { name: 'Request a demo' }).click();
    const events = await page.evaluate(() => window.dataLayer);
    expect(events).toContainEqual({ event: 'sh_cta_demo', label: 'header', page: '/' });
    expect(external).toEqual([]);
  });
});
