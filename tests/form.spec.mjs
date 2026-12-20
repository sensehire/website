// @ts-check
import { test, expect } from '@playwright/test';

const ENDPOINT = 'https://leads.example.test/demo';
const submit = (page) => page.locator('[data-lead-form] [type="submit"]');
const status = (page) => page.locator('[data-form-status]');

async function fill(page) {
  await page.getByLabel('Full name').fill('Sample Buyer');
  await page.getByLabel('Work email').fill('buyer@example.test');
  await page.locator('#f-company').fill('Example Systems');
  await page.locator('#f-consent').check();
}

async function interceptMail(page) {
  await page.addInitScript(() => {
    document.addEventListener('click', (event) => {
      const link = event.target instanceof Element ? event.target.closest('a[href^="mailto:"]') : null;
      if (link) {
        event.preventDefault();
        document.body.dataset.draft = link.getAttribute('href') || '';
      }
    }, true);
  });
}

// Inject configuration only into this page response. The endpoint is always intercepted locally.
async function withEndpoint(page, httpStatus = 200) {
  const received = [];
  await page.route('**/contact/?*', async (route) => {
    const response = await route.fetch();
    const body = (await response.text()).replace('<body ', `<body data-lead-endpoint="${ENDPOINT}" `)
      .replace("connect-src 'self'", `connect-src 'self' ${new URL(ENDPOINT).origin}`);
    await route.fulfill({ response, body });
  });
  await page.route(ENDPOINT, async (route) => {
    received.push(route.request().postDataJSON());
    if (httpStatus) await route.fulfill({ status: httpStatus, contentType: 'application/json', body: '{}' });
  });
  await page.goto('/contact/?interest=growth&extra=untrusted');
  await fill(page);
  return received;
}

test.describe('contact request form', () => {
  test.beforeEach(async ({ page }) => { await interceptMail(page); });

  test('blocks empty fields, invalid email and missing consent, then focuses the first error', async ({ page }) => {
    await page.goto('/contact/');
    await submit(page).click();
    await expect(status(page)).toHaveText('4 fields need attention.');
    await expect(page.getByLabel('Full name')).toBeFocused();
    await expect(page.getByLabel('Full name')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#f-name-error')).toBeVisible();
    await page.getByLabel('Full name').fill('   ');
    await expect(page.getByLabel('Full name')).toHaveAttribute('aria-invalid', 'true');
    await page.getByLabel('Full name').fill('Sample Buyer');
    await expect(page.getByLabel('Full name')).toHaveAttribute('aria-invalid', 'false');
    await page.getByLabel('Work email').fill('not-an-email');
    await page.locator('#f-company').fill('Example Systems');
    await submit(page).click();
    await expect(page.getByLabel('Work email')).toBeFocused();
    await page.getByLabel('Work email').fill('buyer@example.test');
    await submit(page).click();
    await expect(status(page)).toHaveText('One field needs attention.');
    await expect(page.locator('#f-consent')).toBeFocused();
    await expect(page.locator('#f-consent-error')).toBeVisible();
    await expect(page.locator('body')).not.toHaveAttribute('data-draft', /./);
  });

  test('with scripting off the personal fields stay disabled and a direct address is available', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/contact/');
    await expect(page.locator('form')).toHaveAttribute('method', 'post');
    await expect(page.locator('#f-name')).toBeDisabled();
    await expect(submit(page)).toBeDisabled();
    await expect(page.locator('main a[href="mailto:support@sensehire.ai"]').first()).toBeVisible();
    await context.close();
  });

  test('a blocked external script leaves no active fields', async ({ page }) => {
    await page.route('**/assets/js/**', (route) => route.abort());
    await page.goto('/contact/');
    await expect(page.getByLabel('Work email')).toBeDisabled();
    await expect(submit(page)).toBeDisabled();
    await expect(page.locator('main a[href="mailto:support@sensehire.ai"]').first()).toBeVisible();
  });

  test('the trial form opens a draft with optional details, transmits nothing, and clears stale copy on edits', async ({ page }) => {
    const requests = [];
    page.on('request', (request) => { if (request.method() !== 'GET') requests.push(request.url()); });
    await page.goto('/contact/?interest=trial');
    await expect(page.locator('#f-interest')).toHaveValue('trial');
    await fill(page);
    await page.locator('form summary').click();
    await page.getByLabel('Anything we should know?').fill('We run about 150 first rounds a month.');
    await page.getByRole('button', { name: 'Prepare email request' }).click();
    const href = await page.locator('body').getAttribute('data-draft');
    const url = new URL(String(href));
    expect(url.pathname).toBe('support@sensehire.ai');
    expect(url.searchParams.get('subject')).toBe('A 14-day trial: Example Systems');
    expect(url.searchParams.get('body')).toContain('Work email: buyer@example.test');
    expect(url.searchParams.get('body')).toContain('Interested in: A 14-day trial');
    expect(url.searchParams.get('body')).toContain('150 first rounds');
    await expect(status(page)).toContainText('Nothing has been sent from this page');
    await expect(page.getByRole('button', { name: 'Copy the request text' })).toBeVisible();
    await page.locator('#f-consent').uncheck();
    await expect(page.locator('[data-copy-request]')).toBeHidden();
    await expect(page.locator('#f-copy')).toHaveValue('');
    expect(requests).toEqual([]);
  });

  test('carries the chosen industry from the guide into an editable email draft', async ({page}) => {
    await page.goto('/industries/#education');
    await page.locator('#education .btn').click();
    await expect(page.locator('#f-industry')).toHaveValue('education');
    await fill(page);
    await page.locator('form summary').click();
    await page.locator('#f-message').fill('Explore a teaching role.');
    await submit(page).click();
    const href = await page.locator('body').getAttribute('data-draft');
    expect(new URL(String(href)).searchParams.get('body')).toContain('Industry: Education\nExplore a teaching role.');
    await page.locator('#f-industry').selectOption('other');
    await expect(page.locator('[data-copy-request]')).toBeHidden();
    await page.goto('/contact/?industry=unexpected&interest=trial');
    await expect(page.locator('#f-industry')).toHaveValue('');
    await expect(page.locator('#f-interest')).toHaveValue('trial');
  });

  test('industry uses the message field on a configured endpoint and resets cleanly', async ({page}) => {
    const received = await withEndpoint(page);
    await page.locator('#f-industry').selectOption('manufacturing');
    await page.locator('form summary').click();
    await page.locator('#f-message').fill('A'.repeat(960));
    await submit(page).click();
    await expect(status(page)).toContainText('Your request has been received');
    expect(received[0].fields.message).toEqual('Industry: Manufacturing\n' + 'A'.repeat(960));
    expect(received[0].fields.message.length).toBeLessThanOrEqual(1000);
    expect(Object.keys(received[0].fields)).toHaveLength(7);
    await expect(page.locator('#f-industry')).toHaveValue('');
  });

  test('handles unavailable clipboard with selectable plain text and an email address', async ({ page }) => {
    await page.addInitScript(() => { Object.defineProperty(navigator, 'clipboard', { value: undefined }); });
    await page.goto('/contact/#sales');
    await expect(page.locator('#f-interest')).toHaveValue('sales');
    await fill(page);
    await submit(page).click();
    await page.locator('[data-copy-request]').click();
    await expect(page.locator('#f-copy')).toBeFocused();
    await expect(page.locator('#f-copy')).toHaveValue(/Example Systems/);
    await expect(status(page)).toContainText('support@sensehire.ai');
  });

  test('a configured service receives the original fields once, without query or fragment data', async ({ page }) => {
    const received = await withEndpoint(page);
    await submit(page).click();
    await expect(status(page)).toContainText('Your request has been received');
    expect(received).toHaveLength(1);
    expect(received[0].form).toBe('demo-request');
    expect(received[0].fields).toEqual({
      name: 'Sample Buyer', email: 'buyer@example.test', company: 'Example Systems',
      interest: 'growth', message: '', title: '', volume: '',
    });
    expect(received[0].page).toBe(new URL('/contact/', page.url()).href);
    await expect(page.getByLabel('Full name')).toHaveValue('');
    await expect(page.locator('#f-consent')).not.toBeChecked();
    await expect(page.locator('#f-interest')).toHaveValue('growth');
  });

  test('a failed request shows an error, keeps the data and offers recovery', async ({ page }) => {
    await withEndpoint(page, 500);
    await submit(page).click();
    await expect(status(page)).toContainText('We could not confirm delivery');
    await expect(status(page)).toHaveAttribute('data-tone', 'error');
    await expect(page.getByLabel('Full name')).toHaveValue('Sample Buyer');
    await expect(page.locator('[data-copy-request]')).toBeVisible();
    await expect(submit(page)).toBeEnabled();
  });

  test('a slow service locks the form, times out and preserves the request for retry', async ({ page }) => {
    await page.clock.install();
    const received = await withEndpoint(page, 0);
    await submit(page).click();
    await expect(submit(page)).toBeDisabled();
    await expect(page.locator('#f-company')).toBeDisabled();
    await expect(status(page)).toHaveText('Sending your request…');
    await expect.poll(() => received.length).toBe(1);
    await page.clock.fastForward(13000);
    await expect(status(page)).toContainText('timed out');
    await expect(page.locator('#f-company')).toHaveValue('Example Systems');
    await expect(submit(page)).toBeEnabled();
    expect(received).toHaveLength(1);
  });
});
