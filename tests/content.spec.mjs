// @ts-check
import { readFileSync, readdirSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import { notYetAvailable, plans } from '../src/content/plans.mjs';
import { mockPricing, staticPricing } from './pricing-helpers.mjs';

const docs = new URL('../docs/', import.meta.url);
const pages = readdirSync(docs, { recursive: true, encoding: 'utf8' }).filter((name) => name.endsWith('.html') && !name.startsWith('.review'));

test('every page uses the current product wording', () => {
  // Wording of 31 December 2026. Update this list together with the product evidence.
  const outdated = [/nine languages/i, /\bC#/, /no (?:pre-?built )?ATS/i, /connectors (?:are|is) unavailable/i, /no take-home/i,
    /sampled by difficulty/i, /CSV or Excel import/i, /(?:schedule|scheduling) (?:their interviews|a cohort) in batches/i,
    /(?<!Growth, )Business and Enterprise include workforce planning/i, /before tax/i, /organisation|\bcentre\b|practise|programme/i];
  for (const name of pages) {
    const text = readFileSync(new URL(name, docs), 'utf8').replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/g, '');
    for (const claim of outdated) expect(text.match(claim)?.[0], `${name} says ${claim}`).toBeUndefined();
  }
});

test('the menu, the footer and the platform overview lead to the new pages', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const [name, path] of [['Assessment Hub', '/platform/assessment-hub/'], ['Integrations', '/platform/integrations/']]) {
    await page.goto('/platform/');
    await expect(page.locator(`footer a[href="${path}"]`)).toHaveText(name);
    await expect(page.locator(`main .card a[href="${path}"]`)).toHaveText(`Explore ${name}`);
    await page.getByRole('button', { name: 'Platform' }).click();
    await page.locator('#menu-platform').getByRole('link', { name: new RegExp(`^${name}`) }).click();
    await expect(page).toHaveURL(new RegExp(path + '$'));
    await expect(page.locator('h1')).toBeVisible();
  }
});

test('plan cards say which listed items are not available yet', async ({ page }) => {
  await staticPricing(page);
  await page.goto('/pricing/');
  for (const line of notYetAvailable) {
    await expect(page.locator('#growth li').filter({ hasText: line })).toContainText('Not available yet');
  }
  await expect(page.locator('.plan__pending')).toHaveCount(notYetAvailable.length);
  await expect(page.locator('main')).toContainText(`${notYetAvailable.join(' and ')} are part of the plan list but not available yet.`);
  await expect(page.locator('.data--compare th[scope="col"]')).toHaveText(['Plan', 'Credits', 'Seats', 'Interview limits', 'Assessments', 'Recordings']);
  await expect(page.locator('.data--compare tbody tr td:nth-child(5)')).toHaveText(plans.map((plan) => plan.assessments));
  expect(plans.map((plan) => plan.assessments)).toEqual(['Not included', 'Up to 50 assessments a month', 'Up to 200 assessments a month', 'Up to 500 assessments a month', 'No limit']);
});

test('the note stays when the current plans are loaded', async ({ page }) => {
  await mockPricing(page);
  await page.route('**/organizations', async (route) => {
    const { planFragment, pricingResponse } = await import('./pricing-helpers.mjs');
    await route.fulfill({ ...pricingResponse, body: planFragment('organizations').replace('<li>30 seats</li>', '<li>30 seats</li><li>Audit Export</li><li>Assessment Hub · Up to 70 assessments a month</li>') });
  });
  await page.goto('/pricing/');
  await expect(page.locator('#sensehire-plans-organizations')).toHaveAttribute('data-source', 'live');
  await expect(page.locator('#growth li').filter({ hasText: 'Audit Export' })).toContainText('Not available yet');
  await expect(page.locator('#growth .plan__pending')).toHaveCount(1);
  await expect(page.locator('.data--compare')).toContainText('Up to 70 assessments a month');
});

test('a visitor can ask about assessments or a connection', async ({ page }) => {
  await page.goto('/contact/?interest=integrations');
  await expect(page.getByLabel('What would you like?')).toHaveValue('integrations');
  await page.goto('/contact/?interest=assessments');
  await expect(page.getByLabel('What would you like?')).toHaveValue('assessments');
});
