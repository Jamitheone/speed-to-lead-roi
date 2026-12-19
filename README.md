# Speed-to-Lead ROI Calculator

A free, private calculator that estimates the new-business revenue a slow first
response is quietly costing you. Plug in your own funnel numbers and see the
monthly and yearly revenue you could recover by replying to leads faster.

**Live:** https://jamitheone.github.io/speed-to-lead-roi/

Installable as an app on Mac, iPhone and Android (PWA — "Add to Home Screen" /
"Install"). Works offline after the first load. Everything runs in your browser;
nothing you type is sent anywhere.

## How it works

The math uses only your inputs:

```
leads lost      = leads/month  ×  (% lost at your response speed)
deals left      = leads lost   ×  your close rate
monthly at risk = deals left   ×  your average deal value
annual at risk  = monthly × 12
```

The "% lost at your response speed" starts from a rough default for your
response-time band and is fully editable with a slider. It is an estimate you
own, **not** a measured statistic.

## About the research (and what the number is *not*)

The well-known speed-to-lead findings measure the odds of **reaching and
qualifying** a lead, not a guaranteed sale:

- Replying within 5 minutes vs 30 minutes made a lead ~21x more likely to
  qualify (and ~100x more likely to be reached). *Lead Response Management
  Study, Dr. James Oldroyd (MIT Sloan) with InsideSales.com.*
- Contacting within one hour made firms nearly 7x more likely to qualify a lead.
  *"The Short Life of Online Sales Leads," Harvard Business Review, 2011
  (Oldroyd, Elkington, Ledingham).* https://hbr.org/2011/03/the-short-life-of-online-sales-leads

These are shown in the app as context only. The calculator never uses them as an
input, so it cannot claim "21x your revenue." The output is a planning estimate
from your own numbers, not a promise of results.

## Run it locally

No build step. Any static server:

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

## Test

The revenue math has a node oracle (no dependencies):

```sh
node test.js   # -> "speed-to-lead calc ok (15 asserts, 5 buckets)"
```

## License

MIT. Built by [The Staley Social](https://thestaleysocial.com).
