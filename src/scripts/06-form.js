/* Contact requests. Without a lead endpoint, the visitor reviews and sends an email draft.
   With an endpoint, only an HTTP 2xx response confirms receipt. */
(function () {
  'use strict';
  var form = document.querySelector('[data-lead-form]');
  if (!form) return;
  var endpoint = document.body.getAttribute('data-lead-endpoint');
  var salesEmail = document.body.getAttribute('data-sales-email');
  var fields = form.querySelector('fieldset');
  var status = form.querySelector('[data-form-status]');
  var submit = form.querySelector('[type="submit"]');
  var submitLabel = submit.textContent;
  var copyButton = form.querySelector('[data-copy-request]');
  var manualCopy = form.querySelector('[data-manual-copy]');
  var draft = manualCopy.querySelector('textarea');
  var interest = form.elements.interest;
  var track = window.shTrack || function () {};
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var TIMEOUT_MS = 12000;

  var industry = form.querySelector('#f-industry');
  // Only accept known options. Avoid forwarding incoming query parameters to the lead service.
  var params = new URLSearchParams(location.search);
  var sector = params.get('industry');
  Array.prototype.forEach.call(industry.options, function (option) {
    if (option.value === sector) option.defaultSelected = true;
  });
  var requested = params.get('interest');
  if (!requested && location.hash === '#sales') requested = 'sales';
  Array.prototype.forEach.call(interest.options, function (option) {
    if (option.value === requested) option.defaultSelected = true;
  });

  function setStatus(text, tone) {
    status.textContent = text;
    if (tone) status.setAttribute('data-tone', tone);
    else status.removeAttribute('data-tone');
  }

  function valid(field) {
    if (field.type === 'checkbox') return field.checked;
    var value = field.value.trim();
    return value.length > 0 && field.validity.valid && (field.type !== 'email' || EMAIL.test(value));
  }

  function validate() {
    var firstInvalid;
    var count = 0;
    form.querySelectorAll('[required]').forEach(function (field) {
      var ok = valid(field);
      field.setAttribute('aria-invalid', String(!ok));
      if (!ok) { count++; if (!firstInvalid) firstInvalid = field; }
    });
    if (!firstInvalid) return true;
    setStatus(count === 1 ? 'One field needs attention.' : count + ' fields need attention.', 'error');
    firstInvalid.focus();
    return false;
  }

  function clearDraft() {
    copyButton.hidden = true;
    manualCopy.hidden = true;
    draft.value = '';
  }

  form.addEventListener('input', function (event) {
    var field = event.target;
    if (field.getAttribute('aria-invalid') === 'true' && valid(field)) field.setAttribute('aria-invalid', 'false');
    clearDraft();
    setStatus('');
  });

  function asText(data) {
    return [
      'Name: ' + data.name,
      'Work email: ' + data.email,
      'Company or organisation: ' + data.company,
      data.title && 'Role: ' + data.title,
      data.volume && 'Interviews per month: ' + data.volume,
      'Interested in: ' + interest.selectedOptions[0].text,
      data.message && '\n' + data.message,
      '\nI agree to SenseHire using my details to respond to this request.',
    ].filter(Boolean).join('\n');
  }

  copyButton.addEventListener('click', async function () {
    var text = draft.value;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      if (text === draft.value) setStatus('Copied. Paste your request into an email to ' + salesEmail + ' and send it.', 'ok');
    } catch (error) {
      if (text !== draft.value) return;
      manualCopy.hidden = false;
      setStatus('Copy the selected text and email it to ' + salesEmail + '.', 'error');
      draft.focus();
      draft.select();
    }
  });

  function compose(data) {
    draft.value = asText(data);
    copyButton.hidden = false;
    var subject = (data.interest === 'demo' ? 'Demo request' : interest.selectedOptions[0].text) + ': ' + data.company;
    var link = document.createElement('a');
    link.href = 'mailto:' + salesEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(draft.value);
    link.hidden = true;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setStatus('Nothing has been sent from this page. Send the draft in your email app or copy the request and email it to ' + salesEmail + '.', 'ok');
    track('lead_compose', data.interest);
  }

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (fields.disabled) return;
    clearDraft();
    if (!validate()) return;

    // Keep the original seven-field contract. The unnamed checkbox gates contact only.
    var data = {};
    new FormData(form).forEach(function (value, key) { data[key] = String(value).trim(); });
    // Include the displayed industry in the existing message, within its 1,000-character limit.
    if (industry.value) data.message = ['Industry: ' + industry.selectedOptions[0].text, data.message].filter(Boolean).join('\n');
    if (!endpoint) { compose(data); return; }

    fields.disabled = true;
    submit.textContent = 'Sending…';
    setStatus('Sending your request…');
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, TIMEOUT_MS);
    try {
      var response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        redirect: 'error',
        signal: controller.signal,
        body: JSON.stringify({ form: 'demo-request', fields: data, page: location.origin + location.pathname, submittedAt: new Date().toISOString() }),
      });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      form.reset();
      setStatus('Your request has been received. Our team will reply by email.', 'ok');
      track('lead_submit', data.interest);
    } catch (error) {
      var reason = controller.signal.aborted ? 'The request timed out. We could not confirm delivery.' : 'We could not confirm delivery of your request.';
      setStatus(reason + ' Try again or email ' + salesEmail + '.', 'error');
      draft.value = asText(data);
      copyButton.hidden = false;
      track('lead_error', data.interest);
    } finally {
      clearTimeout(timer);
      fields.disabled = false;
      submit.textContent = submitLabel;
    }
  });
  fields.disabled = false;
})();
