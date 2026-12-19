// Speed-to-Lead ROI — pure math, runs in the browser and in node.
// No study statistic is used as a computation input. The numbers below are
// ADJUSTABLE ESTIMATES of how much new-business value a slow first response
// quietly bleeds, by current average response-time bucket. The research
// (see index.html "The research") only establishes that the ODDS of
// qualifying a lead fall sharply after the first 5 minutes — the exact
// revenue share varies by business, so every value here is user-editable.
// ponytail: static heuristic table, not a fitted curve. Expose the override
// in the UI; model a curve only if someone needs per-minute resolution.

(function (root) {
  "use strict";

  // Share of leads effectively lost to slow first contact, by bucket.
  // Editable estimates, not a cited stat.
  var LOST_BY_BUCKET = {
    under5:  0.00, // already inside the 5-minute window — nothing to recover
    "5to30": 0.08,
    "30to60": 0.18,
    "1to24h": 0.32,
    over24h: 0.50
  };

  var BUCKET_LABELS = {
    under5:  "Under 5 minutes",
    "5to30": "5 to 30 minutes",
    "30to60": "30 to 60 minutes",
    "1to24h": "1 to 24 hours",
    over24h: "Over 24 hours"
  };

  // inputs: { leads, closeRate(0..1), dealValue, bucket, lostPct?(0..1 override) }
  function recovered(inp) {
    var lost = (inp.lostPct == null) ? LOST_BY_BUCKET[inp.bucket] : inp.lostPct;
    if (lost == null) throw new Error("unknown bucket: " + inp.bucket);
    var leads = num(inp.leads), close = num(inp.closeRate), deal = num(inp.dealValue);
    var lostLeads = leads * lost;
    var recoveredDeals = lostLeads * close;
    var monthly = recoveredDeals * deal;
    return {
      lost: lost,
      lostLeads: lostLeads,
      recoveredDeals: recoveredDeals,
      monthly: monthly,
      annual: monthly * 12
    };
  }

  function num(v) { v = Number(v); return (isFinite(v) && v > 0) ? v : 0; }

  var api = {
    recovered: recovered,
    LOST_BY_BUCKET: LOST_BY_BUCKET,
    BUCKET_LABELS: BUCKET_LABELS
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.STL = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
