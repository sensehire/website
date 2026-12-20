// @ts-check
import { test, expect } from '@playwright/test';
import { faqGroups } from '../src/content/faqs.mjs';

const total = faqGroups.flatMap(group => group.items).length;

test('FAQ search includes answer text, counts matches and clears without losing open answers', async ({ page }) => {
  await page.goto('/faq/');
  const search = page.getByRole('searchbox', { name: 'Search questions and answers' });
  const directory = page.locator('[data-faq-directory]');
  const count = directory.getByRole('status');
  await expect(count).toHaveText(`${total} of ${total} questions`);
  await search.fill('  MANDARIN   reports  ');
  const match = directory.locator('details:visible');
  await expect(match).toHaveCount(1);
  await expect(count).toHaveText(`1 of ${total} questions`);
  await expect(directory.locator('.faq-group:visible h2')).toHaveText('Product');
  await match.locator('summary').click();
  await expect(match.locator('.faq__answer')).toContainText('Mandarin');
  await directory.getByRole('button', { name: 'Clear search' }).click();
  await expect(search).toBeFocused();
  await expect(match).toHaveCount(total);
  await expect(directory.locator('details[open] .faq__answer')).toContainText('Mandarin');
  await expect(page).toHaveURL(/\/faq\/$/);
});

test('empty search state offers contact options and keyboard reset at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto('/faq/');
  const search = page.getByRole('searchbox');
  await search.fill('zzzzz-no-match-<b>');
  const empty = page.locator('.faq-empty');
  await expect(empty.getByRole('heading')).toHaveText('No matching questions');
  await expect(empty.getByRole('link', { name: 'Connect us' })).toHaveAttribute('href', '/contact/?interest=sales');
  await expect(empty.getByRole('link', { name: 'Request a demo' })).toHaveAttribute('href', '/contact/');
  await expect(page.locator('.faq-group:visible')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await search.press('Escape');
  await expect(search).toHaveValue('');
  await expect(empty).toBeHidden();
  await expect(page.locator('.faq-group:visible')).toHaveCount(faqGroups.length);
});

test('topic and question fragments restore their targets after filtering', async ({ page }) => {
  await page.goto('/faq/#pricing');
  const search = page.getByRole('searchbox');
  await search.fill('Mandarin');
  await page.locator('.faq-nav a[href="#pricing"]').click();
  await expect(search).toHaveValue('');
  await expect(page.locator('#pricing')).toBeVisible();
  const question = page.locator('#security details').first();
  const id = await question.getAttribute('id');
  await search.fill('zzzzz-no-match');
  await page.goto('/faq/#' + id);
  await expect(question.locator('.faq__answer')).toBeVisible();
  await expect(search).toHaveValue('');
});

test('FAQ topics and answers remain available without client scripts', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  try {
    await page.goto('/faq/');
    await expect(page.locator('#faq-query')).toBeHidden();
    await expect(page.locator('.faq-group details:visible')).toHaveCount(total);
    await page.locator('.faq-nav a[href="#pricing"]').click();
    const question = page.locator('#pricing details').first();
    await question.locator('summary').click();
    await expect(question.locator('.faq__answer')).toBeVisible();
  } finally {
    await page.close();
  }
});
