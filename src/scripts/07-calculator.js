/* ROI calculator. Pure arithmetic on the visitor's own inputs; nothing leaves the browser.
   hoursReturned = interviews × share × (interviewerMinutes − reviewMinutes) / 60 */
(function () {
  'use strict';
  var root = document.querySelector('[data-calculator]');
  if (!root) return;
  var plans = JSON.parse(root.getAttribute('data-plans') || '[]');
  var inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
  var get = function (name) { return Number(root.querySelector('[name="' + name + '"]').value); };
  var out = function (name, text) { root.querySelectorAll('[data-out="' + name + '"]').forEach(function (el) { el.textContent = text; }); };

  function update() {
    var interviews = get('interviews');
    var minutes = get('minutes');
    var share = get('share');
    var review = get('review');
    var cost = get('cost');

    var moved = Math.round(interviews * share / 100);
    var duration = get('duration');
    var credits = moved * Math.ceil(duration / 15) * Number(root.dataset.quarterHour);
    var hours = moved * (minutes - review) / 60;
    var value = hours * cost;
    var plan = plans.filter(function (p) { return p.cap === null || (moved <= p.cap && duration <= p.maxMinutes && credits <= p.credits); })[0] || plans[plans.length - 1];

    out('interviews', inr.format(interviews));
    out('minutes', minutes + ' min');
    out('share', share + '%');
    out('review', review + ' min');
    out('cost', '₹' + inr.format(cost));
    out('duration', duration + ' min');
    out('credits', inr.format(credits));
    out('moved', inr.format(moved));
    out('hours', inr.format(Math.round(hours)) + ' hours');
    out('value', (value < 0 ? '−₹' : '₹') + inr.format(Math.abs(Math.round(value))));
    out('plan', plan.name);
    if (plan.price === null) {
      out('planPrice', 'priced by contract');
      out('net', 'Ask us for a quote');
    } else {
      out('planPrice', '₹' + inr.format(plan.price) + ' a month including GST');
      var net = value - plan.price;
      out('net', (net < 0 ? '−₹' : '₹') + inr.format(Math.abs(Math.round(net))));
    }
  }

  root.addEventListener('input', update);
  update();
})();
