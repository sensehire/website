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
