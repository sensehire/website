/* Header: sticky state, mega menus (disclosure pattern), mobile drawer, sticky mobile CTA. */
(function () {
  'use strict';
  var header = document.querySelector('[data-header]');
  if (!header) return;

  // --- Sticky state --------------------------------------------------------
  function onScroll() { header.classList.toggle('is-stuck', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- Mega menus ----------------------------------------------------------
  var items = Array.prototype.slice.call(header.querySelectorAll('[data-menu]'));
  var hoverCapable = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var openItem = null;
  var closeTimer = 0;

  function parts(item) { return { trigger: item.querySelector('.nav-trigger'), panel: item.querySelector('.mega') }; }

  function close(item, returnFocus) {
    if (!item) return;
    var p = parts(item);
    item.removeAttribute('data-pinned');
    p.panel.hidden = true;
    p.trigger.setAttribute('aria-expanded', 'false');
    if (openItem === item) openItem = null;
    header.classList.toggle('is-open', !!openItem);
    if (returnFocus) p.trigger.focus();
  }

  function open(item) {
    if (openItem && openItem !== item) close(openItem);
    var p = parts(item);
    p.panel.hidden = false;
    p.trigger.setAttribute('aria-expanded', 'true');
    openItem = item;
    header.classList.add('is-open');
  }

  items.forEach(function (item) {
    var p = parts(item);
    // Hover opens a menu for pointer users; a click pins it open, and a second click closes it.
    p.trigger.addEventListener('click', function () {
      if (openItem === item && item.hasAttribute('data-pinned')) { close(item); return; }
      open(item);
      item.setAttribute('data-pinned', '');
    });
    p.panel.addEventListener('click', function (event) {
      if (event.target.closest('a')) close(item);
    });
    p.trigger.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        open(item);
        var first = p.panel.querySelector('a');
        if (first) first.focus();
      }
    });
    if (hoverCapable) {
      item.addEventListener('mouseenter', function () { clearTimeout(closeTimer); open(item); });
      item.addEventListener('mouseleave', function () {
        clearTimeout(closeTimer);
        if (item.hasAttribute('data-pinned')) return;
        closeTimer = window.setTimeout(function () { close(item); }, 140);
      });
      p.panel.addEventListener('mouseenter', function () { clearTimeout(closeTimer); });
    }
    item.addEventListener('focusout', function (event) {
      if (!item.contains(event.relatedTarget)) close(item);
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && openItem) close(openItem, true);
  });
  document.addEventListener('click', function (event) {
    if (openItem && !openItem.contains(event.target)) close(openItem);
  });

  // --- Mobile drawer ---------------------------------------------------------
  var toggle = header.querySelector('[data-drawer-toggle]');
  var drawer = document.querySelector('[data-drawer]');
  if (toggle && drawer) {
    var setDrawer = function (isOpen) {
      drawer.hidden = !isOpen;
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('has-drawer', isOpen);
      header.classList.toggle('is-open', isOpen || !!openItem);
      if (isOpen) {
        var first = drawer.querySelector('summary, a');
        if (first) first.focus();
      }
    };
    drawer.addEventListener('click', function (event) {
      if (event.target.closest('a')) setDrawer(false);
    });
    toggle.addEventListener('click', function () { setDrawer(drawer.hidden); });
    document.addEventListener('keydown', function (event) {
      if (drawer.hidden) return;
      if (event.key === 'Escape') { setDrawer(false); toggle.focus(); return; }
      if (event.key !== 'Tab') return;
      // Keep focus inside the toggle + drawer while the drawer is open.
      var focusable = [toggle].concat(Array.prototype.slice.call(drawer.querySelectorAll('a, summary, button')).filter(function (el) { return el.offsetParent !== null; }));
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
    window.matchMedia('(min-width: 1080px)').addEventListener('change', function (mq) { if (mq.matches) setDrawer(false); });
  }

  // --- Sticky mobile CTA -----------------------------------------------------
  var cta = document.querySelector('[data-mobile-cta]');
  var footer = document.querySelector('.site-footer');
  if (cta && footer) {
    var update = function () {
      var past = window.scrollY > window.innerHeight * 0.7;
      var nearFooter = footer.getBoundingClientRect().top < window.innerHeight + 40;
      cta.classList.toggle('is-visible', past && !nearFooter);
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
})();
