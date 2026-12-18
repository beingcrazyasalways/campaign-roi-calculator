# Workshop No. 7 — The Trading Desk · Marketing Campaign ROI Planner

[![Live demo](https://img.shields.io/badge/Live%20demo-Open%20now-E9A13B?style=flat-square)](https://beingcrazyasalways.github.io/campaign-roi-calculator/) [![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE) ![Last commit](https://img.shields.io/github/last-commit/beingcrazyasalways/campaign-roi-calculator?style=flat-square)

**▶ Try it live:** https://beingcrazyasalways.github.io/campaign-roi-calculator/ — no install, runs in your browser.

![Marketing Campaign ROI Planner screenshot](docs/screenshot.webp)


A front-end planning tool that helps you split a monthly marketing budget across channels and estimate what it could return — leads, customers, revenue, ROAS, ROI, and break-even — before you spend.

**Part of The Builder's Atlas** — Workshop No. 7 in Suryansh Thakur's portfolio atlas.
**Portfolio:** https://beingcrazyasalways.github.io/Suryansh-Portfolio/#projects
**Live demo:** https://beingcrazyasalways.github.io/campaign-roi-calculator/

> ⚠ **Honest note:** This is a planning/estimation tool. All projections are calculated from the inputs you enter (budget, CPC/CPL, conversion and close rates, deal value). They are estimates to support decisions, not guarantees of real campaign performance. Front-end demo — sample data, runs locally, no live APIs.

## Workshop identity

**The Trading Desk** — a finance broadsheet: hairline rules, a channel ticker strip, ledger-style tables and serif numerals (Newsreader), set on the Atlas's shared dark/light system.

### Palette (dual theme)

| Token | Midnight Atlas (dark, default) | Daylight Atlas (light) |
|---|---|---|
| Background | `#0B0C0E` Ink Black | `#FAF8F3` Paper |
| Panel | `#141619` | `#FFFFFF` |
| Raised | `#1C1F23` | `#F1EEE6` |
| Hairline | `#2A2E33` | `#E2DED3` |
| Text | `#EDE9E1` Bone | `#17181A` Ink |
| Muted | `#9BA1A8` Ash | `#5C6268` Slate |
| Accent | `#D4AF6A` Ledger Gold | `#8F7134` Ledger Gold (darkened for contrast) |

Small gold text uses a darkened `--accent-strong` (`#7C6128`) in the light theme so body text stays ≥4.5:1; the Ledger Gold accent itself is unchanged for fills, rules and large numerals.

Toggle with the **◐ Theme** button in the parent strip; the choice persists in `localStorage` (`atlas-theme`) and otherwise follows `prefers-color-scheme`. Fonts: Newsreader (display + numerals) + Inter (body/UI).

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
- **Atlas family details:** parent strip/footer linking back to the portfolio, stamp-in title, press-down buttons, dashed route dividers, dual theme, fully responsive (360px phones to 2560px+ TVs), `prefers-reduced-motion` respected

## Tech

- Vanilla HTML, CSS and JavaScript — no build step, no frameworks, no external APIs
- Google Fonts: Newsreader + Inter
- Calculation logic in `app.js` is exported for Node (`module.exports` guard) so it can be unit-tested
- Security: meta CSP (`script-src 'self'` — no inline scripts; theme handling lives in external `theme-init.js`), no inline event handlers, user-entered scenario names are HTML-escaped before rendering, external links use `rel="noopener noreferrer"`

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure: parent strip, broadsheet masthead, ledger totals, channel cards, footer |
| `style.css` | Dual-theme variables, broadsheet/ledger styling, responsive breakpoints |
| `app.js` | ROI calculations, channel UI, scenarios (localStorage), export |
| `theme-init.js` | Theme initialisation + toggle (external for CSP); also sets the early language (`?lang=` → stored choice → browser) |
| `i18n.js` | EN/JA dictionaries + AtlasI18n runtime (language switcher, meta/JSON-LD localisation) |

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

Built by **Suryansh Thakur** — front-end demo, runs entirely in your browser. Part of The Builder's Atlas.

## Languages / 言語

This demo is available in English and Japanese. Use the EN / 日本語 switcher in the top strip, or open it with `?lang=ja` (Japanese) / `?lang=en` (English); the choice is remembered in your browser. All labels, results, break-even insights, scenario comparison and the exported `.txt` summary follow the selected language, while ₹ amounts keep Indian (`en-IN`) formatting in both languages. Scenario names you type are your own data and are never translated. Planning estimates only — projections depend on your inputs.

このデモは英語と日本語で利用できます。上部の EN／日本語 スイッチャーを使うか、`?lang=ja`（日本語）／`?lang=en`（英語）で開いてください。選択はブラウザに記憶されます。ラベル、結果、損益分岐点の表示、シナリオ比較、エクスポートされる `.txt` サマリーは選択した言語に従い、₹ 金額はどちらの言語でもインド式（`en-IN`）表記を維持します。入力したシナリオ名はご自身のデータであり、翻訳されません。計画用の推定値です — 予測は入力値に依存します。

## Engineering notes

- Each channel is projected independently (`projectChannel`) before totals are computed, so assumptions stay visible per channel.
- Break-even is computed both exactly and rounded up to whole customers (`breakEvenExact`, `breakEvenCustomers`).
- Budget allocation distributes spend by ROAS (`allocateByROAS`) rather than splitting evenly.
- Money is formatted as INR with Indian digit grouping; scenarios can be saved and reloaded locally.

## Licence

MIT — see [LICENSE](LICENSE). Built by [Suryansh Thakur](https://github.com/beingcrazyasalways) as part of [The Builder's Atlas](https://beingcrazyasalways.github.io/Suryansh-Portfolio/).
