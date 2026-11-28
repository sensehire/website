/* /sign-in/: forward to the application's sign-in page if it answers, otherwise say that
   sign-in will be back online soon. A no-cors request resolves on any HTTP response from the
   server and rejects only when nothing answers (unknown host, refused connection, TLS failure),
   or when the timeout aborts it. States: checking, down. */
(function () {
  'use strict';
  var root = document.querySelector('[data-signin]');
  if (!root) return;
  var url = root.getAttribute('data-signin-url');
  var timeout = Number(root.getAttribute('data-signin-timeout')) || 5000;
  var title = root.querySelector('[data-signin-title]');
  var retry = root.querySelector('[data-signin-retry]');
  var parts = root.querySelectorAll('[data-show]');
  var retried = false;

  function show(state) {
    root.setAttribute('data-state', state);
    for (var i = 0; i < parts.length; i++) {
      parts[i].hidden = (' ' + parts[i].getAttribute('data-show') + ' ').indexOf(' ' + state + ' ') === -1;
    }
    title.textContent = state === 'down' ? 'Sign-in will be back online soon' : 'Sign in';
  }

  function check() {
    show('checking');
    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = setTimeout(function () { if (controller) controller.abort(); }, timeout);
    fetch(url, { mode: 'no-cors', cache: 'no-store', credentials: 'omit', signal: controller ? controller.signal : undefined })
      .then(function () {
        clearTimeout(timer);
        location.replace(url);
      })
      .catch(function () {
        clearTimeout(timer);
        show('down');
        if (window.shTrack) window.shTrack('sign_in_unavailable', retried ? 'retry' : 'first');
        if (retried) retry.focus();
      });
  }

  retry.addEventListener('click', function () {
    retried = true;
    check();
  });
  check();
})();
