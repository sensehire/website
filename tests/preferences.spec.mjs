// @ts-check
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { site } from '../src/site.config.mjs';
import { renderDocument } from '../src/components/layout.mjs';

for (const provider of ['plausible','gtm']) {
  test(provider + ' stays off until opt-in, remembers decline and supports withdrawal', async ({page}) => {
    const requests = [];
    const config = {...site,analytics:{...site.analytics,provider,id:'GTM-SAMPLE'}};
    const source = readFileSync(new URL('../docs/index.html',import.meta.url),'utf8');
    const asset = (name) => source.match(new RegExp('(/assets/[^"]+/' + name + '[^"]+)'))?.[1] || '';
    const html = renderDocument({path:'/consent-check/',title:'Test',description:'Functional test',
      render:()=>'<h1>Preferences</h1>'},
      {site:config,assets:{css:asset('site.css'),home:'',js:asset('site.js')},pages:[]});
    await page.route('**/consent-check/',route=>route.fulfill({contentType:'text/html',body:html}));
    await page.route('https://**/*',route=>{
      requests.push(route.request().url());
      return route.fulfill({body:'',contentType:'text/javascript'});
    });
    await page.goto('/consent-check/');
    const notice = page.locator('[data-analytics]');
    await expect(notice).toBeVisible();
    await notice.getByRole('button',{name:'Decline'}).click();
    await page.reload();
    await expect(notice).toBeHidden();
    expect(requests).toEqual([]);
    const open = page.locator('[data-privacy-settings]');
    await open.click();
    await notice.getByRole('button',{name:'Allow analytics'}).click();
    await expect.poll(()=>requests.length).toBe(1);
    expect(new URL(requests[0]).hostname).toBe(provider === 'gtm' ? 'www.googletagmanager.com' : 'plausible.io');
    await open.click();
    await Promise.all([page.waitForEvent('load'), notice.getByRole('button',{name:'Decline'}).click()]);
    await expect(notice).toBeHidden();
    expect(requests).toHaveLength(1);
  });
}
