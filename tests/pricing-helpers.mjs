// Tests run without the billing service. Match its public HTML contract, including
// two cycles, non-catalogue prices, a credit block and an application link.
import { site } from '../src/site.config.mjs';

export const plansBase = site.plansBaseUrl.replace(/\/+$/, '') + '/';
export const pricingResponse = {
  contentType: 'text/html; charset=utf-8',
  headers: { 'Access-Control-Allow-Origin': '*' },
};

export function planFragment(audience) {
  const org = audience === 'organizations';
  const name = org ? 'Growth' : 'Plus';
  return `<section data-sh-pricing="${audience}">
    <div class="shp-toggle"><span class="shp-save">Annual discount</span></div>
    <div class="shp-grid"><article class="shp-card shp-card--hl">
      <span class="shp-tag">Featured</span><h3 class="shp-name">${name}</h3>
      <p class="shp-tagline">${org ? 'Company hiring' : 'Personal practice'}</p>
      <div class="shp-cyc shp-cyc--m"><span class="shp-amount">${org ? '₹45,000' : '₹250'}</span>
        <span class="shp-suffix">/ month</span><div class="shp-lines"><p>Including GST</p></div></div>
      <div class="shp-cyc shp-cyc--a"><span class="shp-amount">${org ? '₹37,500' : '₹208'}</span>
        <span class="shp-suffix">/ month</span><div class="shp-lines"><p>Billed annually</p></div></div>
      <div class="shp-box"><p class="shp-box-title">2,500 credits</p></div>
      <a class="shp-cta" href="http://localhost:4000/login?plan=${name.toLowerCase()}">Choose ${name}</a>
      <ul class="shp-bullets"><li>${org ? '30 seats' : 'Interview practice'}</li></ul>
    </article></div>
    <div class="shp-rates"><ul><li>CV analysis<span>3 credits</span></li></ul></div>
    <p class="shp-note">All prices include GST.</p>
  </section>`;
}

export async function staticPricing(page) {
  await page.route(plansBase + '*', route => route.fulfill({ ...pricingResponse, status: 503, body: '' }));
}

export async function mockPricing(page) {
  await page.route(plansBase + '*', route => route.fulfill({
    ...pricingResponse, body: planFragment(route.request().url().split('/').pop()),
  }));
}
