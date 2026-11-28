/* Pricing: monthly / annual switch. Both prices are in the markup; this only shows one. */
(function () {
  'use strict';
  var toggle = document.querySelector('[data-billing-toggle]');
  if (!toggle) return;
  var buttons = Array.prototype.slice.call(toggle.querySelectorAll('button'));
  function set(period) {
    buttons.forEach(function (button) { button.setAttribute('aria-pressed', String(button.value === period)); });
    document.querySelectorAll('[data-period]').forEach(function (el) { el.hidden = el.getAttribute('data-period') !== period; });
  }
  buttons.forEach(function (button) { button.addEventListener('click', function () { set(button.value); }); });
  set('monthly');
})();
