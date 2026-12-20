// @ts-check
import { test, expect } from '@playwright/test';
import { staticPricing } from './pricing-helpers.mjs';
import AxeBuilder from '@axe-core/playwright';
import { plans } from '../src/content/plans.mjs';

test('centered and illustrated pages share compact heading spacing', async ({ page }) => {
  await staticPricing(page);
  for (const path of ['/pricing/', '/platform/talent-intelligence/']) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    for (const { width, expected } of [
      { width: 1440, expected: [24, 16, 12] },
      { width: 390, expected: [16, 12, 8] },
    ]) {
      await page.setViewportSize({ width, height: 900 });
      const gaps = await page.evaluate(() => {
        const boxes = ['.site-header', '.breadcrumbs', '.page-hero .eyebrow', 'h1']
          .map(selector => {
            const element = document.querySelector(selector);
            if (!element) throw new Error(`Missing ${selector}`);
            return element.getBoundingClientRect();
          });
        return boxes.slice(1).map((box, i) => Math.round(box.top - boxes[i].bottom));
      });
      expect(gaps, `${path} at ${width}px`).toEqual(expected);
    }
  }
});

test('desktop sections share 40px margins at 1440px', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  for (const [left, right] of [
    ['.site-header .brand', '.header-actions'],
    ['#preview', '#preview'],
    ['.industry-links', '.industry-links'],
    ['.integrity-checks', '.integrity-example'],
    ['.decision-grid', '.decision-grid'],
    ['.footer-grid', '.footer-grid'],
  ]) {
    const start = await page.locator(left).evaluate(el => el.getBoundingClientRect().left);
    const end = await page.locator(right).evaluate(el => el.getBoundingClientRect().right);
    expect(start, left).toBeCloseTo(40, 0);
    expect(end, right).toBeCloseTo(1400, 0);
  }
  await expect(page.locator('.interview__stage > .interview__guest')).toBeVisible();
});

test('the simulated interview reaches review and can be revisited without media access', async ({page}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'mediaDevices', {get() { throw Error('Unexpected device request'); }});
  });
  await page.goto('/');
  const preview = page.locator('#preview');
  const next = preview.locator('[data-next]');
  const prev = preview.locator('[data-back]');
  await expect(prev).toBeDisabled();
  await expect(preview.locator('.exchange:visible')).toHaveCount(1);
  await next.click();
  await expect(preview.locator('.exchange:visible')).toContainText('agreed to call the customer by four');
  await prev.click();
  await expect(next).toBeFocused();
  await next.click();
  await next.click();
  await expect(next).toHaveText('View sample report');
  await next.click();
  await expect(preview.locator('#hero-tab-report')).toBeFocused();
  await preview.getByRole('link', {name:'View sample report'}).click();
  await expect(page).toHaveURL(/tour\/#evidence$/);
  await expect(page.locator('#tour-panel-evidence')).toBeVisible();
});

test('tour stop links work after a direct tab selection and hash navigation at 320px', async ({page}) => {
  await page.setViewportSize({width:320,height:740});
  await page.goto('/tour/#report');
  const list = page.getByRole('tablist',{name:'Tour stops'});
  expect(await list.evaluate(el=>el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
  await page.locator('#tour-tab-board').click();
  await expect(page).toHaveURL(/#board$/);
  await expect(page.locator('#tour-panel-board')).toBeVisible();
  await page.locator('#tour-panel-board').getByRole('link',{name:'Previous'}).click();
  await expect(page.locator('#tour-panel-code')).toBeVisible();
  await page.locator('#tour-tab-scenario').click();
  await page.locator('#tour-panel-scenario').getByRole('link',{name:'Next step'}).click();
  await expect(page.locator('#tour-panel-report')).toBeVisible();
  await page.locator('[data-drawer-toggle]').click();
  await page.locator('[data-drawer] summary').filter({hasText:'Resources'}).click();
  await page.locator('[data-drawer]').getByRole('link',{name:'Sample Report'}).click();
  await expect(page.locator('[data-drawer]')).toBeHidden();
  await expect(page.locator('#tour-panel-evidence')).toBeVisible();
});

test('enlarging a screenshot shows a loaded image, supports pan and restores focus', async ({page, browserName}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto('/platform/analytics/');
  const expand = page.locator('.page-hero .expand-shot');
  await expand.focus();
  await expand.press('Enter');
  const viewer = page.getByRole('dialog');
  await expect(viewer).toBeVisible();
  await expect.poll(()=>viewer.locator('img').evaluate(img=>img.naturalWidth)).toBeGreaterThan(1000);
  await viewer.getByRole('button',{name:'Zoom in'}).click();
  expect(await viewer.locator('section').evaluate(el=>el.scrollWidth > el.clientWidth)).toBe(true);
  if (browserName === 'chromium') {
    const results = await new AxeBuilder({page}).include('.viewer').analyze();
    expect(results.violations.map(v=>v.id)).toEqual([]);
  }
  await page.keyboard.press('Escape');
  await expect(viewer).toBeHidden();
  await expect(expand).toBeFocused();
});

test('seat and credit details agree across plans, trial requests and the price comparison', async ({page}) => {
  await staticPricing(page);
  await page.goto('/pricing/');
  for (const plan of plans) {
    const card = page.locator('#' + plan.id);
    await expect(card).toContainText(plan.seats ? plan.seats + ' seats' : 'Unlimited seats');
    await expect(card).toContainText(plan.credits ? plan.credits.toLocaleString('en-IN') + ' credits' : 'Committed credits');
    await expect(card.locator('a')).toHaveAttribute('href', '/contact/?interest=' + plan.id);
  }
  await page.locator('#trial a').click();
  await expect(page.locator('#f-interest')).toHaveValue('trial');
  await expect(page.locator('main')).toContainText('trial for ' + plans[0].seats + ' users');
});

test('the ROI estimator checks credits and duration as well as scheduling capacity', async ({page}) => {
  await page.goto('/roi-calculator/');
  const plan = page.locator('[data-out="plan"]');
  await expect(plan).toHaveText('Business');
  await page.locator('#calc-duration').fill('60');
  await expect(page.locator('[data-out="credits"]')).toHaveText('28,000');
  await expect(plan).toHaveText('Enterprise');
  await page.locator('#calc-interviews').fill('20');
  await expect(plan).toHaveText('Growth');
  await page.locator('#calc-duration').fill('15');
  await expect(plan).toHaveText('Starter');
  await page.locator('#calc-minutes').fill('20');
  await page.locator('#calc-review').fill('40');
  await expect(page.locator('[data-out="hours"]')).toHaveText('-5 hours');
});

test('failed scripts leave navigation, sample content and direct contact available', async ({page}) => {
  await page.route('**/assets/js/*.js*',route=>route.abort());
  await page.goto('/');
  await expect(page.locator('.basic-menu')).toBeVisible();
  await expect(page.locator('#hero-panel-map')).toBeVisible();
  await expect(page.locator('.exchange:visible')).toHaveCount(3);
  await page.goto('/platform/');
  expect(await page.locator('[data-reveal]').evaluateAll(ns=>ns.every(n=>getComputedStyle(n).opacity!=='0'))).toBe(true);
  await page.goto('/contact/');
  await expect(page.locator('#f-email')).toBeDisabled();
  await expect(page.locator('main a[href^="mailto:"]').first()).toBeVisible();
});

test('internal project notes and captures are excluded from the preview server', async ({request}) => {
  for(const path of ['/.review/product-evidence.md','/%2ereview/before/home-390-light.png','/.REVIEW/benchmark.md']) {
    expect((await request.get(path)).status()).toBe(404);
  }
});

test('pricing and calculator sales links preselect the matching request', async ({page}) => {
  for (const [path,label] of [['/pricing/', 'Talk to sales'], ['/roi-calculator/', 'Discuss this estimate']]) {
    await page.goto(path);
    const action = page.locator('a[data-track="cta_sales"]').filter({hasText:label});
    await action.click();
    await expect(page.locator('#f-interest')).toHaveValue('sales');
  }
});

test('fraud checks are keyboard accessible and link to appeals, privacy and support', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  await page.locator('a[href="#fraud-detection"]').press('Enter');
  await expect(page.locator('#fraud-heading')).toBeInViewport();
  const checks = page.locator('#fraud-detection details');
  await expect(checks).toHaveCount(3);
  await expect(checks.first().locator('p')).toBeVisible();
  for (const i of [1, 2]) {
    await checks.nth(i).locator('summary').press('Space');
    await expect(checks.nth(i).locator('p')).toBeVisible();
    await expect(checks.nth(i - 1).locator('p')).toBeHidden();
  }
  await page.locator('.integrity-example .link-arrow').click();
  await expect(page.locator('#rights')).toBeInViewport();
  await expect(page.locator('#rights')).toContainText('appeal');
  await page.locator('#rights .link-arrow').click();
  await expect(page.locator('#privacy')).toBeInViewport();
  await page.goto('/');
  await page.locator('.home-faq').getByRole('link', {name:'Help and Support', exact:true}).click();
  await expect(page.locator('#support')).toBeInViewport();
  await expect(page.locator('#support a[href^="mailto:"]')).toHaveAttribute('href','mailto:support@sensehire.ai');
});
