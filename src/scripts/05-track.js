/* Provider-neutral analytics events.
   Every element with data-track emits { event, label, page } to window.dataLayer and as a
   "sh:track" DOM event. Nothing is sent anywhere unless an analytics provider is configured
   in src/site.config.mjs; when Plausible is present the event is forwarded to it. */
(function () {
  'use strict';
  window.dataLayer = window.dataLayer || [];

  function track(name, label, extra) {
    var payload = { event: 'sh_' + name, label: label || '', page: location.pathname };
    if (extra) for (var key in extra) payload[key] = extra[key];
    window.dataLayer.push(payload);
    document.dispatchEvent(new CustomEvent('sh:track', { detail: payload }));
    if (typeof window.plausible === 'function') window.plausible(name, { props: { label: payload.label, page: payload.page } });
  }
  window.shTrack = track;

  document.addEventListener('click', function (event) {
    var el = event.target.closest ? event.target.closest('[data-track]') : null;
    if (el) track(el.getAttribute('data-track'), el.getAttribute('data-track-label'));
  });

  document.querySelectorAll('details.faq__item').forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) track('faq_open', item.id);
    });
  });
})();

/* Providers stay off until the visitor has approved this specific configuration. */
(function () {
  const notice = document.querySelector('[data-analytics]');
  if (!notice) return;
  const settings = document.querySelector('[data-privacy-settings]');
  const { analytics, setting } = notice.dataset;
  const key = 'sensehire-analytics:' + analytics + ':' + setting;
  let enabled = false;
  let choice;
  try { choice = localStorage.getItem(key); } catch { /* Ask again next visit. */ }

  function load() {
    if (enabled) return;
    const script = document.createElement('script');
    if (analytics === 'plausible') {
      script.src = 'https://plausible.io/js/script.js';
      script.dataset.domain = setting;
    } else if (analytics === 'gtm') {
      // Avoid passing events from before consent to the newly loaded container.
      window.dataLayer = [{ 'gtm.start': Date.now(), event: 'gtm.js' }];
      script.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(setting);
    } else return;
    enabled = true;
    document.head.append(script);
  }

  settings.addEventListener('click', () => {
    notice.hidden = false;
    notice.querySelector('button').focus();
  });
  notice.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
    try { localStorage.setItem(key, button.value); } catch { /* This document only. */ }
    notice.hidden = true;
    if (button.value === 'allow') load();
    else if (enabled) location.reload();
  }));
  if (choice === 'allow') load();
  else if (choice !== 'deny') notice.hidden = false;
})();
