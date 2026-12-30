// @ts-check
import { test, expect } from '@playwright/test';
import { staticPricing, mockPricing, pricingResponse, plansBase, planFragment } from './pricing-helpers.mjs';

const org = '#sensehire-plans-organizations';
const ind = '#sensehire-plans-individuals';

test('saved plans show GST-inclusive prices, invoice totals and credit allowances', async ({ page }) => {
  await staticPricing(page);
  await page.goto('/pricing/');
  for (const group of [org, ind]) await expect(page.locator(group)).toHaveAttribute('data-source', 'fallback');
  const amounts = page.locator('.shp-amount:visible');
  const credits = page.locator('.plan__credits strong:visible');
  await expect(amounts).toHaveText(['₹0', '₹7,100', '₹14,400', '₹32,600', 'Custom']);
  await expect(credits).toHaveText(['1,000 credits', '4,000 credits', '10,000 credits', '25,000 credits', 'Committed credits']);
  await expect(page.locator('#starter .plan__credits')).toContainText('about 40 half-hour interviews');
  await expect(page.locator('.data--compare tbody tr').filter({ hasText: 'Starter' })).toContainText('Up to 40 interviews a month');
  await expect(page.locator('#calculator')).toContainText('Advanced integrity review 10 credits per started 15 min');
  await expect(page.locator('#calculator')).toContainText('Assessment Hub 25 credits per Assessment');
  await page.getByRole('button', { name: /Annual/ }).click();
  await expect(amounts).toHaveText(['₹0', '₹5,917', '₹12,000', '₹27,167', 'Custom']);
  await expect(page.locator('#starter .plan__note:visible')).toHaveText('billed ₹71,000.01 yearly (incl. 18% GST)');
  await expect(page.locator('#business .plan__note:visible')).toContainText('₹3,26,000.02 yearly');
  await page.getByRole('radio', { name: 'Individual' }).check();
  await expect(amounts).toHaveText(['₹0', '₹166', '₹416']);
  await expect(page.locator('#pro .plan__note:visible')).toContainText('₹4,990 yearly');
  await expect(credits).toHaveText(['100 credits', '200 credits', '500 credits']);
  await expect(page.locator('.plan__credits span:visible')).toHaveText(['One-time grant', 'Per month', 'Per month']);
  await page.getByRole('button', { name: 'Monthly' }).click();
  await expect(amounts).toHaveText(['₹0', '₹199', '₹499']);
});

test('an offer missing credits falls back for that audience only', async ({ page }) => {
  await mockPricing(page);
  await page.route(plansBase + 'organizations', route => route.fulfill({
    ...pricingResponse, body: planFragment('organizations').replace('2,500 credits', ''),
  }));
  await page.goto('/pricing/');
  await expect(page.locator(org)).toHaveAttribute('data-source', 'fallback');
  await expect(page.locator(ind)).toHaveAttribute('data-source', 'live');
  await expect(page.locator('#growth .plan__credits')).toContainText('10,000 credits');
});

test('loads both public embeds once and keeps the billing period when switching', async ({ page }) => {
  const urls = [];
  page.on('request', request => { if (request.url().startsWith(plansBase)) urls.push(request.url()); });
  await mockPricing(page);
  await page.goto('/pricing/');
  for (const selector of [org, ind]) await expect(page.locator(selector)).toHaveAttribute('data-source', 'live');
  await expect(page.getByRole('radio', {name:'Organization'})).toBeChecked();
  await expect(page.locator(org)).toContainText('Company hiring');
  await expect(page.locator('.shp-amount:visible')).toHaveText('₹45,000');
  await expect(page.locator('.data--compare')).toContainText('30 seats');
  await expect(page.locator('#calculator')).toContainText('3 credits');
  await page.getByRole('button', {name:/Annual discount/}).click();
  await expect(page.locator('.shp-amount:visible')).toHaveText('₹37,500');
  await page.getByRole('radio', {name:'Organization'}).press('ArrowRight');
  await expect(page.getByRole('radio', {name:'Individual'})).toBeChecked();
  await expect(page.locator(org)).toBeHidden();
  await expect(page.locator('.data--compare')).toBeHidden();
  await expect(page.locator('#calculator')).toBeHidden();
  await expect(page.locator('.shp-amount:visible')).toHaveText('₹208');
  await expect(page.getByRole('link', {name:'Choose Plus'})).toHaveAttribute('href','http://localhost:4000/login?plan=plus');
  await page.getByRole('button',{name:'Monthly'}).click();
  await expect(page.locator('.shp-amount:visible')).toHaveText('₹250');
  await page.getByRole('radio', {name:'Organization'}).check();
  await expect(page.locator('.shp-amount:visible')).toHaveText('₹45,000');
  expect(urls.sort()).toEqual([plansBase+'individuals', plansBase+'organizations']);
});

test('an invalid response leaves the individual catalogue intact without affecting organizations', async ({ page }) => {
  await mockPricing(page);
  await page.route(plansBase+'individuals', route => route.fulfill({...pricingResponse,body:planFragment('individuals').replace('₹208','')}));
  await page.goto('/pricing/');
  await expect(page.locator(ind)).toHaveAttribute('data-source','fallback');
  await expect(page.locator(org)).toHaveAttribute('data-source','live');
  await expect(page.locator('.plan-status')).toBeEmpty();
  await page.getByRole('radio', {name:'Individual'}).check();
  await expect(page.locator('.plan-status')).toContainText('saved plans');
  await expect(page.locator('.plan__name:visible')).toHaveText(['Free','Plus','Pro']);
  await expect(page.locator('#plus .plan__price:visible')).toContainText('₹199');
  await page.getByRole('button',{name:/Annual/}).click();
  await expect(page.locator('#plus .shp-amount:visible')).toHaveText('₹166');
  await expect(page.locator('#plus .plan__note:visible')).toContainText('₹1,990 yearly');
});

test('a delayed organization timeout does not overwrite a live individual selection', async ({ page }) => {
  await page.clock.install();
  await mockPricing(page);
  await page.route(plansBase+'organizations', () => {});
  await page.goto('/pricing/',{waitUntil:'domcontentloaded'});
  await page.getByRole('radio',{name:'Individual'}).check();
  await expect(page.locator(ind)).toHaveAttribute('data-source','live');
  await page.clock.fastForward(5500);
  await expect(page.locator(org)).toHaveAttribute('data-source','fallback');
  await expect(page.locator('.shp-amount:visible')).toHaveText('₹250');
  await page.getByRole('radio',{name:'Organization'}).check();
  await expect(page.locator('.plan:visible')).toHaveCount(5);
  await expect(page.locator('#growth')).toContainText('₹14,400');
});

test('static audience selection works even when scripts cannot run', async ({ browser }) => {
  const page=await browser.newPage({javaScriptEnabled:false,viewport:{width:360,height:800}});
  await page.goto('http://localhost:4321/pricing/');
  await expect(page.locator('.plan:visible')).toHaveCount(5);
  await page.getByRole('radio',{name:'Individual'}).check();
  await expect(page.locator('.plan:visible')).toHaveCount(3);
  await expect(page.locator('#pro .shp-amount:visible')).toHaveText('₹499');
  await expect(page.locator('#pro')).toContainText('500 credits');
  const annual = page.locator('#pro noscript .plan__note');
  await expect(annual).toBeVisible();
  await expect(annual).toHaveText('₹4,990 billed yearly, including GST.');
  await expect(page.locator('[data-billing-toggle]')).toBeHidden();
  await page.close();
});

test('only the matching plan markup and trusted actions are displayed', async ({ page }) => {
  await page.route(plansBase+'*', route => route.fulfill({...pricingResponse,body:planFragment('individuals')
    .replace('http://localhost:4000/login?plan=plus','https://unrelated.example/')
    .replace('Personal practice','Personal practice<style>body {display:none}</style>')}));
  await page.goto('/pricing/');
  await expect(page.locator(org)).toHaveAttribute('data-source','fallback');
  await page.getByRole('radio',{name:'Individual'}).check();
  await expect(page.locator(ind)).toHaveAttribute('data-source','live');
  await expect(page.locator(ind+' style')).toHaveCount(0);
  await expect(page.locator('#plus a')).toHaveAttribute('href','/sign-in/');
});
