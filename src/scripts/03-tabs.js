/* Tabs (WAI-ARIA Authoring Practices: automatic activation, roving tabindex). */
(function () {
  'use strict';
  document.querySelectorAll('[data-tabs]').forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    function select(tab, focus) {
      tabs.forEach(function (other) {
        var selected = other === tab;
        var panel = document.getElementById(other.getAttribute('aria-controls'));
        other.setAttribute('aria-selected', String(selected));
        other.tabIndex = selected ? 0 : -1;
        if (panel) {
          if (selected) panel.removeAttribute('data-tab-hidden'); else panel.setAttribute('data-tab-hidden', '');
        }
      });
      if (focus) tab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () { select(tab, false); });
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
      if (match) select(match, false);
    }
    fromHash();
    window.addEventListener('hashchange', fromHash);
  });
})();
