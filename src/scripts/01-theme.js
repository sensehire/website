/* Theme toggle. The class on <html> is set before first paint by an inline script in the
   document head; this file only handles the button. */
document.documentElement.classList.add('js');
(function () {
  'use strict';
  var KEY = 'sensehire-site-theme';
  var root = document.documentElement;
  var button = document.querySelector('[data-theme-toggle]');
  if (!button) return;

  function current() { return root.classList.contains('dark') ? 'dark' : 'light'; }
  function label() { button.setAttribute('aria-label', current() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); }

  button.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    root.classList.remove('light', 'dark');
    root.classList.add(next);
    try { localStorage.setItem(KEY, next); } catch (e) { /* storage unavailable */ }
    label();
  });
  label();
})();
