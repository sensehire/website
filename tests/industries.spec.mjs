// @ts-check
import { test, expect } from '@playwright/test';
import { industries } from '../src/content/industries.mjs';
import { watch } from './helpers.mjs';

test.use({ reducedMotion: 'reduce' });

test('each industry has three matching exchanges, a review and a relevant next step', async ({ page }) => {
  const problems = watch(page);
  await page.goto('/');
  const picker = page.locator('[data-industry]');
  const review = page.locator('.demo-report');
  await expect(picker.locator('option')).toHaveCount(12);
  for (const { id, role, turns, evidence, probe } of industries) {
    await picker.selectOption(id);
    await expect(page.locator('#hero-tab-interview')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('.transcript__head [data-role]')).toHaveText(role);
    await expect(page.locator('[data-back]')).toBeDisabled();
    for (const [i, [question, answer]] of turns.entries()) {
      const exchange = page.locator('.exchange:visible');
      await expect(exchange.locator('p')).toHaveText([question, answer]);
      if (id === 'technology' && i === 1) await expect(exchange).toContainText('idempotency');
      await page.locator('[data-next]').click();
    }
    await expect(page.locator('#hero-tab-report')).toBeFocused();
    await expect(review.locator('[data-evidence]')).toHaveText(evidence);
    await expect(review.locator('[data-probe]')).toHaveText(probe);
    await expect(review.locator('a.link-arrow')).toHaveAttribute('href', id === 'banking' ? '/tour/#evidence' : '/industries/#' + id);
    if (id === 'banking') await expect(review.locator('.shot')).toBeVisible();
    else {
      await expect(review.locator('.shot')).toBeHidden();
      await expect(review.locator('blockquote')).toBeVisible();
      await expect(review.locator('blockquote')).toContainText(turns[1][1]);
    }
  }
  await picker.selectOption('banking');
  await page.locator('#hero-tab-report').click();
  await expect(review.locator('.shot')).toBeVisible();
  await expect(review.locator('.answer-note')).toBeHidden();
  expect(problems).toEqual([]);
});

test('sector links, keyboard selection, sharing and reload preserve the example', async ({page}) => {
  await page.goto('/');
  const grid = page.locator('.industry-links');
  for (const { id, name } of industries) {
    await expect(grid.getByRole('link', {name, exact:true})).toHaveAttribute('href', '/industries/#'+id);
  }
  await grid.getByRole('link',{name:'Government'}).click();
  await expect(page.locator('#government')).toBeInViewport();
  await page.locator('#industry-tab-government').press('ArrowRight');
  await expect(page.locator('#industry-tab-education')).toBeFocused();
  await expect(page).toHaveURL(/#education$/);
  await page.reload();
  await expect(page.locator('#education')).toBeInViewport();
  await expect(page.locator('header a[data-track="cta_demo"]').first()).toHaveAttribute('href','/contact/?industry=education');
  await page.locator('#education .industry-brief a').click();
  await expect(page.locator('[data-industry]')).toHaveValue('education');
  await page.locator('[data-industry]').selectOption('finance');
  await page.reload();
  await expect(page.locator('[data-industry]')).toHaveValue('finance');
  await expect(page.locator('header a[data-track="cta_demo"]')).toHaveAttribute('href','/contact/?industry=finance');
  await page.goBack();
  await expect(page.locator('#industry-tab-education')).toHaveAttribute('aria-selected','true');
  await page.goForward();
  await expect(page.locator('#hero-panel-interview')).toContainText('Financial analyst');
  await page.goto('/?industry=unknown');
  await expect(page.locator('[data-industry]')).toHaveValue('banking');
});

test('the full sector guide and follow-ups are readable without scripts', async ({browser}) => {
  const context = await browser.newContext({javaScriptEnabled:false});
  const page = await context.newPage();
  await page.goto('/industries/#telecom');
  await expect(page.locator('#telecom')).toBeInViewport();
  await expect(page.locator('.industry-tabs .tabs__list')).toBeHidden();
  for (const { id, role, turns, another } of industries) {
    const guide = page.locator('#'+id);
    await expect(guide.locator('h2')).toHaveText(role);
    await expect(guide.locator('.another-role')).toContainText(another[0]);
    await expect(guide.locator('.btn')).toHaveAttribute('href','/contact/?industry='+id);
    await guide.locator('summary').click();
    await expect(guide.locator('blockquote')).toHaveText([turns[0][0], ...turns.map(t=>t[1])]);
    await expect(guide.locator('blockquote').last()).toBeVisible();
  }
  await context.close();
});

test('the industry switcher and adjacent controls fit across breakpoints', async ({page}) => {
  await page.goto('/?industry=manufacturing#preview');
  await page.evaluate(()=>document.fonts.ready);
  for (const width of [320, 370, 390, 590, 720, 721, 768, 865, 866, 971, 1080, 1141, 1281, 1440, 2560]) {
    await page.setViewportSize({width, height:900});
    // A resize crosses breakpoints that move the selector to a separate row.
    await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
    await page.locator('#preview').evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));
    const layout = await page.evaluate(()=>{
      const rect = selector=>document.querySelector(selector).getBoundingClientRect();
      const map = rect('#hero-tab-map'), picker = rect('.demo-status');
      return {
        visible:picker.top >= rect('header').bottom - 1 && picker.left >= 0 && picker.right <= innerWidth,
        clear:picker.bottom <= map.top || picker.left >= map.right,
        fits:document.documentElement.scrollWidth <= innerWidth
      };
    });
    expect(layout, width + 'px').toEqual({visible:true, clear:true, fits:true});
  }
});

