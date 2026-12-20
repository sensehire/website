/* Tabs (WAI-ARIA Authoring Practices: automatic activation, roving tabindex). */
(function () {
  'use strict';
  // Carry a visitor's explicit selection to general demo links. Keep plan and guide links intact.
  const demoLinks = document.querySelectorAll('a[data-track="cta_demo"][href="/contact/"]');
  window.addEventListener('sh:industry', function (event) {
    demoLinks.forEach(function (link) {
      link.href = '/contact/?industry=' + encodeURIComponent(event.detail);
    });
  });

  document.querySelectorAll('[data-tabs]').forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    function select(tab, focus, fromLocation) {
      if (!fromLocation && /^(tour|industry)-tab-/.test(tab.id)) {
        history.replaceState(null, '', '#' + tab.id.split('-tab-')[1]);
      }
      tabs.forEach(function (other) {
        var selected = other === tab;
        var panel = document.getElementById(other.getAttribute('aria-controls'));
        other.setAttribute('aria-selected', String(selected));
        other.tabIndex = selected ? 0 : -1;
        if (panel) {
          if (selected) panel.removeAttribute('data-tab-hidden'); else panel.setAttribute('data-tab-hidden', '');
        }
      });
      if (tab.id.startsWith('industry-tab-')) {
        window.dispatchEvent(new CustomEvent('sh:industry', {detail:tab.id.slice('industry-tab-'.length)}));
      }
      if (focus) tab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        select(tab, false);
        if (tab.id.startsWith('industry-tab-')) {
          var panel = document.getElementById(tab.getAttribute('aria-controls'));
          if (panel && panel.getBoundingClientRect().top > innerHeight * .6) {
            root.scrollIntoView({block:'start'});
          }
        }
      });
      tab.addEventListener('keydown', function (event) {
        var next = null;
        if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
        else if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
        else if (event.key === 'Home') next = tabs[0];
        else if (event.key === 'End') next = tabs[tabs.length - 1];
        if (next) { event.preventDefault(); select(next, true); }
      });
    });

    // Deep link: /tour/#report selects the tab whose key matches the hash.
    function fromHash() {
      var key = location.hash.replace('#', '');
      if (!key) return;
      var match = tabs.filter(function (tab) { return tab.id.slice(-key.length - 5) === '-tab-' + key; })[0];
      if (match) {
        select(match, false, true);
        // The linked guide may have been hidden when the browser resolved its fragment.
        if (match.id.startsWith('industry-tab-')) document.getElementById(key)?.scrollIntoView({behavior:'instant'});
      }
    }
    fromHash();
    window.addEventListener('hashchange', fromHash);
  });
})();
