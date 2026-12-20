/* Reveal only after this controller loads. Reduced motion keeps all content visible. */
(function () {
  'use strict';
  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if (!nodes.length) return;
  if (!('IntersectionObserver' in window)) {
    nodes.forEach(function (node) { node.classList.add('is-in'); });
    return;
  }
  document.documentElement.classList.add('reveal-ready');
  // Stagger siblings that enter together.
  nodes.forEach(function (node) {
    var siblings = Array.prototype.filter.call(node.parentElement.children, function (el) { return el.hasAttribute('data-reveal'); });
    var index = siblings.indexOf(node);
    if (index > 0) node.style.setProperty('--i', String(Math.min(index, 5)));
  });
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
  nodes.forEach(function (node) { observer.observe(node); });
})();
