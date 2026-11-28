/* Lead form.
   With SH_CONFIG.leadEndpoint set, the form POSTs JSON and reports success only on a 2xx
   response. Without an endpoint it composes an email in the visitor's own mail app and says
   plainly that nothing has been sent from the page. */
(function () {
  'use strict';
  var form = document.querySelector('[data-lead-form]');
  if (!form) return;
  // Runtime configuration is carried on <body> (see components/layout.mjs).
  var config = { leadEndpoint: document.body.getAttribute('data-lead-endpoint') || null, salesEmail: document.body.getAttribute('data-sales-email') };
  var status = form.querySelector('[data-form-status]');
  var submit = form.querySelector('[type="submit"]');
  var copyButton = form.querySelector('[data-copy-request]');
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var lastText = '';

  // Pre-select the interest from ?interest=trial etc.
  try {
    var wanted = new URLSearchParams(location.search).get('interest');
    var select = form.querySelector('[name="interest"]');
    if (wanted && select) {
      Array.prototype.forEach.call(select.options, function (option) { if (option.value === wanted) select.value = wanted; });
    }
  } catch (e) { /* ignore */ }

  function setStatus(text, tone) {
    status.textContent = text;
    if (tone) status.setAttribute('data-tone', tone); else status.removeAttribute('data-tone');
  }

  function validate() {
    var firstInvalid = null;
    var count = 0;
    form.querySelectorAll('[required]').forEach(function (field) {
      var value = (field.value || '').trim();
      var ok = value.length > 0 && (field.type !== 'email' || EMAIL.test(value));
      field.setAttribute('aria-invalid', String(!ok));
      if (!ok) { count += 1; if (!firstInvalid) firstInvalid = field; }
    });
    if (firstInvalid) {
      setStatus(count === 1 ? 'One field needs attention.' : count + ' fields need attention.', 'error');
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  form.querySelectorAll('input, select, textarea').forEach(function (field) {
    field.addEventListener('input', function () { if (field.getAttribute('aria-invalid') === 'true') field.setAttribute('aria-invalid', 'false'); });
  });

  function values() {
    var data = {};
    new FormData(form).forEach(function (value, key) { data[key] = String(value).trim(); });
    return data;
  }

  function asText(data) {
    return [
      'Name: ' + data.name,
      'Work email: ' + data.email,
      'Company: ' + data.company,
      data.title ? 'Role: ' + data.title : '',
      data.volume ? 'Interviews per month: ' + data.volume : '',
      data.interest ? 'Interested in: ' + data.interest : '',
      '',
      data.message || '',
    ].filter(function (line, index, all) { return line !== '' || (index > 0 && all[index - 1] !== ''); }).join('\n');
  }

  if (copyButton) {
    copyButton.addEventListener('click', function () {
      if (!lastText || !navigator.clipboard) return;
      navigator.clipboard.writeText(lastText).then(function () { copyButton.textContent = 'Copied'; });
    });
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!validate()) return;
    var data = values();
    lastText = asText(data);
    var track = window.shTrack || function () {};

    if (!config.leadEndpoint) {
      var subject = 'Demo request: ' + data.company;
      var href = 'mailto:' + config.salesEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lastText);
      setStatus('Your email app should now be open with this request ready to send to ' + config.salesEmail + '. Nothing has been sent from this page. If no email app opened, copy the request below and send it to that address.', 'ok');
      if (copyButton) copyButton.hidden = false;
      track('lead_compose', data.interest || 'demo');
      // A real link click, so the browser hands the mailto: URL to the visitor's mail app.
      var link = document.createElement('a');
      link.href = href;
      link.hidden = true;
      document.body.appendChild(link);
      link.click();
      link.remove();
      return;
    }

    submit.disabled = true;
    var label = submit.textContent;
    submit.textContent = 'Sending…';
    setStatus('Sending your request…');
    fetch(config.leadEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ form: 'demo-request', fields: data, page: location.href, submittedAt: new Date().toISOString() }),
    }).then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      form.reset();
      setStatus('Thank you. Your request has been received and we will reply to ' + data.email + '.', 'ok');
      track('lead_submit', data.interest || 'demo');
    }).catch(function () {
      setStatus('We could not send your request. Please try again, or email ' + config.salesEmail + ' directly.', 'error');
      if (copyButton) copyButton.hidden = false;
      track('lead_error', data.interest || 'demo');
    }).then(function () {
      submit.disabled = false;
      submit.textContent = label;
    });
  });
})();
