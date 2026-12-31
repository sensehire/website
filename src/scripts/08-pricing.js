// The public endpoints return HTML fragments, not JSON. Only copy pricing fields
// into the site. Remote styles, scripts and event attributes stay in an inert template.
(function () {
  'use strict';
  const root = document.querySelector('[data-pricing]');
  if (!root) return;
  const base = new URL(root.dataset.plansBase);
  const groups = [...root.querySelectorAll('[data-catalog]')];
  const billing = root.querySelector('[data-billing-toggle]');
  const saving = billing.querySelector('small');
  const status = root.querySelector('.plan-status');
  const local = host => ['localhost', '127.0.0.1', '[::1]'].includes(host);
  let period = 'monthly';

  function update() {
    const selected = root.querySelector('[name="plan-type"]:checked').value;
    const group = groups.find(el => el.dataset.catalog === selected);
    billing.hidden = !group.querySelector('[data-period="annual"]');
    saving.textContent = group.dataset.source === 'loading' ? '' : group.dataset.saving || '';
    saving.hidden = !saving.textContent;
    billing.querySelectorAll('button').forEach(btn => btn.setAttribute('aria-pressed', String(btn.value === period)));
    root.querySelectorAll('[data-period]').forEach(el => { el.hidden = el.dataset.period !== period; });
    status.textContent = group.dataset.source === 'loading' ? 'Loading current plans…'
      : group.dataset.source === 'fallback' ? 'Showing saved plans. Confirm current prices before signing up.' : '';
  }

  root.querySelectorAll('[name="plan-type"]').forEach(input => input.addEventListener('change', update));
  billing.querySelectorAll('button').forEach(btn => btn.addEventListener('click', () => {
    period = btn.value;
    update();
  }));

  function node(tag, cls, text) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  }
  const text = (el, selector) => el.querySelector(selector)?.textContent.trim() || '';
  const check = root.querySelector('.checklist svg');

  // The service lists some lines before the application offers them.
  const pending = root.dataset.pending.split('|').map(line => line.toLowerCase());

  function item(label) {
    const li = node('li');
    const line = node('span', '', label);
    if (pending.includes(label.toLowerCase())) line.append(' ', node('small', 'plan__pending', 'Not available yet'));
    li.append(check.cloneNode(true), line);
    return li;
  }

  function actionUrl(link, individual) {
    const fallback = individual && root.dataset.appOrigin ? '/sign-in/' : '/contact/?interest=sales';
    if (!link?.getAttribute('href')) return fallback;
    const url = new URL(link.getAttribute('href'), base);
    const trusted = url.origin === location.origin || url.origin === root.dataset.appOrigin ||
      url.origin === base.origin || (local(location.hostname) && url.origin === 'http://localhost:4000');
    return trusted && ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : fallback;
  }

  function buildCard(source, individual, index) {
    const name = text(source, '.shp-name');
    const tagline = text(source, '.shp-tagline');
    const label = text(source, '.shp-cta');
    if (!name || !tagline || !label) throw Error('Incomplete card');
    const featured = source.classList.contains('shp-card--hl');
    const card = node('article', 'plan shp-card' + (featured ? ' plan--featured' : ''));
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const known = individual ? ['free', 'plus', 'pro'] : ['trial', 'starter', 'growth', 'business', 'enterprise'];
    card.id = known.includes(slug) ? slug : 'offer-' + (individual ? 'individual-' : 'org-') + index;
    const heading = node('h3', 'plan__name shp-name', name);
    heading.id = 'plan-' + card.id;
    card.setAttribute('aria-labelledby', heading.id);
    if (featured) card.append(node('span', 'plan__flag', text(source, '.shp-tag') || 'Recommended'));
    card.append(heading, node('p', 'plan__for', tagline));

    const prices = source.querySelectorAll('.shp-cyc');
    if (!prices.length || prices.length > 2) throw Error('Invalid price options');
    for (const price of prices) {
      const amount = text(price, '.shp-amount');
      if (!amount) throw Error('Missing amount');
      const block = node('div', 'shp-cyc');
      if (price.matches('.shp-cyc--m')) block.dataset.period = 'monthly';
      if (price.matches('.shp-cyc--a')) block.dataset.period = 'annual';
      const line = node('p', 'plan__price');
      line.append(node('span', 'shp-amount', amount), node('small', '', text(price, '.shp-suffix')));
      const notes = [...price.querySelectorAll('.shp-lines p')].map(p => p.textContent.trim());
      block.append(line, node('p', 'plan__note', notes.join(' ')));
      card.append(block);
    }
    const credits = text(source, '.shp-box-title');
    const detail = text(source, '.shp-box-note');
    if (!credits) throw Error('Missing credit allowance');
    const box = node('div', 'plan__credits');
    box.append(node('strong', '', credits), node('span', '', detail));
    card.append(box);
    const action = node('a', 'btn ' + (featured ? 'btn--primary' : 'btn--secondary'),
      /^contact sales$/i.test(label) ? 'Connect us' : label);
    action.href = actionUrl(source.querySelector('a.shp-cta'), individual);
    action.dataset.track = 'plan_cta';
    action.dataset.trackLabel = card.id;
    action.setAttribute('aria-describedby', heading.id);
    card.append(action);
    const bullets = [...source.querySelectorAll('.shp-bullets li:not(.shp-upsell)')].map(li => li.textContent.trim());
    const list = node('ul', 'checklist');
    list.append(...bullets.map(item));
    card.append(list);
    const upgrade = text(source, '.shp-upsell');
    if (upgrade) card.append(node('p', 'plan__upgrade', upgrade));
    return {card, name, credits, detail, bullets};
  }

  // Build the comparison from this response, so removed plans and old limits
  // cannot appear alongside the current catalogue.
  function comparison(cards) {
    const table = node('table', 'data data--compare');
    const row = table.createTHead().insertRow();
    for (const title of ['Plan', 'Credits', 'Seats', 'Interview limits', 'Assessments', 'Recordings']) {
      const th = node('th', '', title);
      th.scope = 'col';
      row.append(th);
    }
    const tbody = table.createTBody();
    for (const plan of cards) {
      const tr = tbody.insertRow();
      const th = node('th', '', plan.name);
      th.scope = 'row';
      tr.append(th);
      const match = pattern => plan.bullets.find(line => pattern.test(line)) || 'See plan details';
      const assessments = plan.bullets.find(line => /^assessment hub/i.test(line));
      for (const value of [[plan.credits, plan.detail].filter(Boolean).join(' · '),
          match(/seats?/i), match(/interview(s| cap)/i),
          assessments ? assessments.split(' · ')[1] || 'Included' : 'Not included', match(/recording/i)]) {
        tr.insertCell().textContent = value;
      }
    }
    return table;
  }

  function render(group, source) {
    const fragment = document.createElement('template');
    fragment.innerHTML = source;
    const audience = group.dataset.catalog;
    const section = fragment.content.querySelector('section[data-sh-pricing="' + audience + '"]');
    if (!section) throw Error('Wrong catalogue');
    const individual = audience === 'individuals';
    const cards = [...section.querySelectorAll('article.shp-card')].map((el, i) => buildCard(el, individual, i));
    if (!cards.length || new Set(cards.map(c => c.card.id)).size !== cards.length) throw Error('Invalid plans');
    const cycles = section.querySelector('.shp-toggle, .shp-cyc--m, .shp-cyc--a');
    for (const {card} of cards) {
      if (cycles && (!card.querySelector('[data-period="monthly"]') || !card.querySelector('[data-period="annual"]'))) {
        throw Error('Incomplete billing cycles');
      }
    }
    const grid = node('div', 'plans shp-grid');
    grid.dataset.shPricing = audience;
    grid.append(...cards.map(c => c.card));
    const note = node('p', 'note center plan-footnote', text(section, '.shp-note'));
    if (!individual) {
      const rates = [...section.querySelectorAll('.shp-rates li')].map(li =>
        [...li.childNodes].map(part => part.textContent.trim()).join(' ').replace(/\b1 credits\b/g, '1 credit'));
      const terms = root.querySelector('#calculator .checklist');
      if (rates.length) {
        terms.replaceChildren(...rates.map(item));
        const link = node('a', '', 'How credits work');
        link.href = '#calculator';
        note.append(' ', link);
      } else {
        terms.replaceChildren(item('Check the current plan for available credits and usage limits.'));
      }
      root.querySelector('.data--compare').replaceWith(comparison(cards));
    }
    group.dataset.saving = text(section, '.shp-save');
    group.replaceChildren(grid, note);
    group.dataset.source = 'live';
  }

  async function load(group) {
    // Never direct public visitors to a service on their own computer.
    if (local(base.hostname) && !local(location.hostname)) {
      group.dataset.source = 'fallback';
      return;
    }
    group.dataset.source = 'loading';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    try {
      const response = await fetch(new URL(group.dataset.catalog, base), {
        credentials: 'omit', signal: controller.signal, redirect: 'error'
      });
      if (!response.ok) throw Error('Pricing unavailable');
      render(group, await response.text());
    } catch {
      // Each embed is pre-rendered. A failure never clears either plan list.
      group.dataset.source = 'fallback';
    } finally {
      clearTimeout(timeout);
      update();
    }
  }

  groups.forEach(load);
  update();
})();
