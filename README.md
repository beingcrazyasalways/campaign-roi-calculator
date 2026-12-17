# Marketing Campaign ROI Planner

A front-end planning tool that helps you split a monthly marketing budget across channels and estimate what it could return — leads, customers, revenue, ROAS, ROI, and break-even — before you spend.

**Live demo:** https://beingcrazyasalways.github.io/campaign-roi-calculator/
**Portfolio:** https://beingcrazyasalways.github.io/Suryansh-Portfolio/

> ⚠ **Honest note:** This is a planning/estimation tool. All projections are calculated from the inputs you enter (budget, CPC/CPL, conversion and close rates, deal value). They are estimates to support decisions, not guarantees of real campaign performance.

## What it does

Plan a monthly budget across four channels — SEO/Content, Social Media (organic), Paid Ads, and Email Marketing — and see the projected funnel for each, live as you type.

## Features

- **4 channels, two input modes each:** CPC mode (CPC + conversion rate % → leads) or Direct CPL (cost per lead), plus close rate % and average deal value (₹)
- **Live per-channel results:** clicks (CPC mode), leads, customers, revenue, ROAS, profit, cost per customer
- **Plan totals:** total budget, leads, customers, revenue, blended ROAS, overall ROI %, profit
- **Channel comparison chart:** live CSS bars comparing projected revenue and ROAS per channel
- **Budget allocation helper:** enter a total budget and auto-allocate proportional to channel ROAS (minimum 10% per channel), with a before/after table
- **Break-even insight per channel:** e.g. "Paid Ads breaks even at ≥ 1 customer/month at current deal value"
- **Scenario save & compare:** save named plans to `localStorage`, load/delete them, and compare budget, leads, revenue, ROAS and ROI in a table
- **Export:** download a `.txt` summary report of the current plan
- **Indian number formatting:** ₹ values formatted with `toLocaleString('en-IN')` (e.g. ₹1,50,000)
- **Safe maths:** pure calculation functions handle zero/empty inputs without NaN or Infinity

## Tech

- Vanilla HTML, CSS and JavaScript — no build step, no frameworks, no external APIs
- Google Fonts: Space Grotesk (headings) + Inter (body)
- Dark glass-card UI with amber/orange accent, fully responsive
- Calculation logic in `app.js` is exported for Node (`module.exports` guard) so it can be unit-tested

## How to run locally

```bash
git clone https://github.com/beingcrazyasalways/campaign-roi-calculator.git
cd campaign-roi-calculator
# open index.html in your browser, or serve it:
npx serve .
```

Then edit any budget, CPC/CPL, rate or deal value — totals, chart, break-even lines and allocation update instantly.

## The maths

- CPC mode: `Clicks = Budget ÷ CPC` → `Leads = Clicks × Conversion Rate` → `Customers = Leads × Close Rate`
- CPL mode: `Leads = Budget ÷ CPL` → `Customers = Leads × Close Rate`
- `Revenue = Customers × Deal Value` · `ROAS = Revenue ÷ Budget` · `ROI = (Revenue − Budget) ÷ Budget × 100`
- `Break-even customers = ceil(Budget ÷ Deal Value)`

Real results also depend on creative, targeting, landing pages, seasonality and follow-up — use this as a starting point, then validate with real spend.

---

Built by **Suryansh Thakur** · Estimation tool — projections depend on your inputs.
