(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var usd0 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  var KEY = "stl";

  var els = {
    leads: $("leads"), close: $("close"), deal: $("deal"), bucket: $("bucket"),
    override: $("override"), overridePct: $("overridePct"),
    annual: $("annual"), monthly: $("monthly"),
    lostLeads: $("lostLeads"), lostDeals: $("lostDeals"), lostPctShown: $("lostPctShown"),
    dot: $("dot"), scoreTxt: $("scoreTxt"), reset: $("reset")
  };

  var SCORE = {
    under5:  ["var(--good)", "Under 5 minutes puts you inside the window where qualification odds peak. Protect it."],
    "5to30": ["var(--good)", "Good, but every extra minute past 5 chips away at qualification odds."],
    "30to60": ["var(--warn)", "Response odds fall off fast in the first hour. There is money to recover here."],
    "1to24h": ["var(--bad)", "Most of your qualification odds are gone before you reply. This is the big leak."],
    over24h: ["var(--bad)", "A day-plus delay means you are usually not the first to respond, and rarely the one who wins."]
  };

  function bandDefaultPct() { return Math.round(STL.LOST_BY_BUCKET[els.bucket.value] * 100); }

  function syncBandDefault() { els.override.value = bandDefaultPct(); }

  function render() {
    var lostPct = Number(els.override.value) / 100;
    var r = STL.recovered({
      leads: els.leads.value,
      closeRate: Number(els.close.value) / 100,
      dealValue: els.deal.value,
      bucket: els.bucket.value,
      lostPct: lostPct
    });
    els.annual.textContent = usd0.format(Math.round(r.annual));
    els.monthly.textContent = usd0.format(Math.round(r.monthly)) + " / month";
    els.lostLeads.textContent = "~" + round1(r.lostLeads) + " / mo";
    els.lostDeals.textContent = "~" + round1(r.recoveredDeals) + " / mo";
    els.lostPctShown.textContent = Math.round(lostPct * 100) + "%";
    els.overridePct.textContent = Math.round(lostPct * 100) + "%";

    var s = SCORE[els.bucket.value];
    els.dot.style.background = s[0];
    els.scoreTxt.textContent = s[1];
    save();
  }

  function round1(x) { return Math.round(x * 10) / 10; }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify({
        leads: els.leads.value, close: els.close.value, deal: els.deal.value,
        bucket: els.bucket.value, override: els.override.value
      }));
    } catch (e) {}
  }

  function load() {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    if (d) {
      if (d.leads != null) els.leads.value = d.leads;
      if (d.close != null) els.close.value = d.close;
      if (d.deal != null) els.deal.value = d.deal;
      if (d.bucket) els.bucket.value = d.bucket;
      els.override.value = (d.override != null) ? d.override : bandDefaultPct();
    } else {
      syncBandDefault();
    }
  }

  // Wire up
  ["leads", "close", "deal"].forEach(function (k) {
    els[k].addEventListener("input", render);
  });
  els.bucket.addEventListener("change", function () { syncBandDefault(); render(); });
  els.override.addEventListener("input", render);
  els.reset.addEventListener("click", function () { syncBandDefault(); render(); });

  load();
  render();
  // Service worker is registered by the injected tag in index.html.
})();
