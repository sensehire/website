// @ts-check
import { test, expect } from '@playwright/test';

async function fill(page) {
  await page.getByLabel('Full name').fill('Asha Rao');
  await page.getByLabel('Work e-mail').fill('asha.rao@example.com');
  await page.locator('#f-company').fill('Example Systems');
  await page.getByLabel('Anything we should know?').fill('We run about 150 first rounds a month.');
}

test.describe('demo request form', () => {
  test('required fields are validated and the first error is focused', async ({ page }) => {
    await page.goto('/contact/');
    await page.getByRole('button', { name: /request/i }).first().click();
    await expect(page.locator('[data-form-status]')).toHaveText('3 fields need attention.');
    await expect(page.getByLabel('Full name')).toBeFocused();
    await expect(page.getByLabel('Full name')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#f-name-error')).toBeVisible();
    await page.getByLabel('Full name').fill('Asha Rao');
    await expect(page.getByLabel('Full name')).toHaveAttribute('aria-invalid', 'false');
    await page.getByLabel('Work e-mail').fill('not-an-email');
    await page.locator('#f-company').fill('Example Systems');
    await page.getByRole('button', { name: /request/i }).first().click();
    await expect(page.locator('[data-form-status]')).toHaveText('One field needs attention.');
    await expect(page.getByLabel('Work e-mail')).toBeFocused();
  });

  test('without an endpoint it composes an e-mail and says nothing was sent', async ({ page }) => {
    const requests = [];
    page.on('request', (request) => { if (request.method() !== 'GET') requests.push(request.url()); });
    await page.addInitScript(() => {
      window.__mailto = [];
      document.addEventListener('click', (event) => {
        const link = event.target instanceof Element ? event.target.closest('a[href^="mailto:"]') : null;
        if (link && link.hidden) { event.preventDefault(); window.__mailto.push(link.getAttribute('href')); }
      }, true);
    });
    await page.goto('/contact/?interest=trial');
    await expect(page.locator('#f-interest')).toHaveValue('trial');
    await fill(page);
    await page.getByRole('button', { name: 'Prepare e-mail request' }).click();
    const hrefs = await page.evaluate(() => window.__mailto);
    expect(hrefs).toHaveLength(1);
    const url = new URL(hrefs[0]);
    expect(url.pathname).toBe('sales@sensehire.ai');
    expect(url.searchParams.get('subject')).toBe('Demo request: Example Systems');
    expect(url.searchParams.get('body')).toContain('Work email: asha.rao@example.com');
    expect(url.searchParams.get('body')).toContain('Interested in: trial');
    await expect(page.locator('[data-form-status]')).toContainText('Nothing has been sent from this page');
    await expect(page.getByRole('button', { name: 'Copy the request text' })).toBeVisible();
    expect(requests).toEqual([]);
  });

  test.describe('with a lead endpoint configured', () => {
    const ENDPOINT = 'https://leads.example.test/demo';
    async function withEndpoint(page, status) {
      await page.route('**/contact/', async (route) => {
        const response = await route.fetch();
        const body = (await response.text()).replace('<body data-sales-email', `<body data-lead-endpoint="${ENDPOINT}" data-sales-email`)
          .replace("connect-src 'self'", `connect-src 'self' ${new URL(ENDPOINT).origin}`);
        await route.fulfill({ response, body });
      });
      const received = [];
      await page.route(ENDPOINT, async (route) => {
        received.push(route.request().postDataJSON());
        await route.fulfill({ status, contentType: 'application/json', body: '{}' });
      });
      await page.goto('/contact/');
      await fill(page);
      return received;
    }

    test('success is shown only after a 2xx response', async ({ page }) => {
      const received = await withEndpoint(page, 200);
      await page.locator('form [type="submit"]').click();
      await expect(page.locator('[data-form-status]')).toContainText('Your request has been received');
      expect(received).toHaveLength(1);
      expect(received[0].form).toBe('demo-request');
      expect(received[0].fields).toMatchObject({ name: 'Asha Rao', email: 'asha.rao@example.com', company: 'Example Systems' });
      await expect(page.getByLabel('Full name')).toHaveValue('');
    });

    test('a failed request shows an error and keeps what was typed', async ({ page }) => {
      await withEndpoint(page, 500);
      await page.locator('form [type="submit"]').click();
      await expect(page.locator('[data-form-status]')).toContainText('We could not send your request');
      await expect(page.locator('[data-form-status]')).toHaveAttribute('data-tone', 'error');
      await expect(page.getByLabel('Full name')).toHaveValue('Asha Rao');
      await expect(page.locator('form [type="submit"]')).toBeEnabled();
    });
  });
});
