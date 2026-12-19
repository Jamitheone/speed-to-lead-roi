// Oracle: node test.js  ->  "speed-to-lead calc ok (N asserts)" or throws.
var STL = require("./calc.js");

var n = 0;
function eq(a, b, msg) {
  n++;
  if (a !== b) throw new Error("FAIL " + msg + ": got " + a + " want " + b);
}
function approx(a, b, msg) {
  n++;
  if (Math.abs(a - b) > 1e-6) throw new Error("FAIL " + msg + ": got " + a + " want " + b);
}
function throws(fn, msg) {
  n++;
  try { fn(); } catch (e) { return; }
  throw new Error("FAIL " + msg + ": expected throw");
}

// Known worked example: 100 leads, 30% close, $2000 deal, 1-24h bucket (0.32 lost)
// lostLeads = 32, deals = 9.6, monthly = 19200, annual = 230400
var r = STL.recovered({ leads: 100, closeRate: 0.30, dealValue: 2000, bucket: "1to24h" });
approx(r.lostLeads, 32, "lostLeads");
approx(r.recoveredDeals, 9.6, "recoveredDeals");
approx(r.monthly, 19200, "monthly");
approx(r.annual, 230400, "annual");

// Already fast -> nothing to recover
eq(STL.recovered({ leads: 100, closeRate: 0.3, dealValue: 2000, bucket: "under5" }).monthly, 0, "under5 zero");

// Override wins over the bucket heuristic
approx(STL.recovered({ leads: 100, closeRate: 0.3, dealValue: 2000, bucket: "under5", lostPct: 0.10 }).monthly,
  6000, "override");

// Unknown bucket throws
throws(function () { STL.recovered({ leads: 10, closeRate: 0.2, dealValue: 100, bucket: "nope" }); }, "bad bucket");

// Zero / junk inputs degrade to 0, never NaN
eq(STL.recovered({ leads: 0, closeRate: 0.3, dealValue: 2000, bucket: "over24h" }).monthly, 0, "zero leads");
eq(STL.recovered({ leads: "x", closeRate: 0.3, dealValue: 2000, bucket: "over24h" }).monthly, 0, "junk leads");

// Annual is always 12x monthly
var r2 = STL.recovered({ leads: 250, closeRate: 0.22, dealValue: 850, bucket: "30to60" });
approx(r2.annual, r2.monthly * 12, "annual=12x");

// Every bucket has a label
Object.keys(STL.LOST_BY_BUCKET).forEach(function (b) {
  n++;
  if (!STL.BUCKET_LABELS[b]) throw new Error("FAIL missing label: " + b);
});

console.log("speed-to-lead calc ok (" + n + " asserts, " + Object.keys(STL.LOST_BY_BUCKET).length + " buckets)");
