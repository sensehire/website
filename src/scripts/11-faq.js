/* Enhance the directory in place. Queries stay in memory and never enter analytics or the URL. */
(function () {
  'use strict';
  const directory = document.querySelector('[data-faq-directory]');
  if (!directory) return;
  const search = directory.querySelector('.faq-search');
  const field = search.querySelector('input');
  const reset = search.querySelector('button');
  const count = search.querySelector('[role="status"]');
  const empty = directory.querySelector('.faq-empty');
  const groups = [...directory.querySelectorAll('.faq-group')];
  const entries = [...directory.querySelectorAll('details.faq__item')].map(item => ({
    item,
    text: normalise(item.textContent),
  }));

  function normalise(text) {
    return text.toLowerCase().replace(/[-–—]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function filter() {
    const terms = normalise(field.value).split(' ');
    let found = 0;
    for (const entry of entries) {
      entry.item.hidden = !terms.every(term => entry.text.includes(term));
      if (!entry.item.hidden) found++;
    }
    for (const group of groups) {
      group.hidden = !group.querySelector('details:not([hidden])');
    }
    count.textContent = found + ' of ' + entries.length + ' questions';
    empty.hidden = found !== 0;
    reset.hidden = !field.value;
  }

  function clearSearch() {
    field.value = '';
    filter();
  }

  function showFragment() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target || !directory.contains(target)) return;
    const wasHidden = target.hidden;
    if (field.value) clearSearch();
    if (target.matches('details.faq__item')) target.open = true;
    if (wasHidden) target.scrollIntoView({ block: 'start' });
  }

  field.addEventListener('input', filter);
  field.addEventListener('keydown', event => {
    if (event.key === 'Escape' && field.value) {
      event.preventDefault();
      clearSearch();
    }
  });
  reset.addEventListener('click', () => {
    clearSearch();
    field.focus();
  });
  // Restore the destination before the browser scrolls, including same-hash clicks.
  directory.querySelector('.faq-nav').addEventListener('click', event => {
    if (event.target.closest('a') && field.value) clearSearch();
  });
  window.addEventListener('hashchange', showFragment);
  window.addEventListener('pageshow', filter);
  filter();
  search.hidden = false;
  showFragment();
})();
