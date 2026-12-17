/* AtlasI18n runtime — canonical contract for The Builder's Atlas family.
   API: window.AtlasI18n = { lang, t(key, vars), setLang(lang), apply(root?), onChange(fn) }
   Event: document CustomEvent('atlas:langchange', {detail:{lang}})
   Static: data-i18n (textContent), data-i18n-html (trusted dict HTML),
           data-i18n-attr="aria-label:key;placeholder:key;title:key;alt:key",
           data-i18n-meta="key" on <title>/meta (title textContent, meta content).
   Switcher: .lang-switch > .lang-btn[data-lang="en"|"ja"], aria-pressed synced.
   Storage: localStorage 'atlas-lang'. Canonical IDs (channels/slugs) stay English. */
(function(){
"use strict";
var DICT = {en:{"meta.title": "The Trading Desk — Marketing Campaign ROI Planner | Suryansh Thakur", "meta.description": "Workshop No. 7 in The Builder's Atlas: plan marketing budgets across SEO, social, paid ads and email. Estimate leads, revenue, ROAS and break-even from your own inputs. Front-end demo — planning estimates only.", "meta.ogTitle": "The Trading Desk — Marketing Campaign ROI Planner", "meta.ogDescription": "Plan budgets across SEO, social, paid ads and email. Estimate leads, revenue, ROAS and break-even. Front-end demo — planning estimates only.", "meta.twTitle": "The Trading Desk — Marketing Campaign ROI Planner", "meta.twDescription": "Plan budgets across SEO, social, paid ads and email. Estimate leads, revenue, ROAS and break-even. Front-end demo — planning estimates only.", "meta.ogLocale": "en_US", "common.langEnAria": "Switch language to English", "common.langJaAria": "Switch language to Japanese", "common.language": "Language", "common.theme": "Theme", "common.themeToDark": "Switch to dark theme", "common.themeToLight": "Switch to light theme", "strip.text": "Workshop No. 7 — a Suryansh Thakur build · Part of The Builder's Atlas", "strip.back": "← Back to the Atlas", "strip.monogram": "ST compass monogram", "hero.eyebrow": "Workshop No. 7 · The Trading Desk", "hero.dateline": "Front-end demo · Sample inputs · Runs locally", "hero.title": "Marketing Campaign <span class=\"grad\">ROI Planner</span>", "hero.subtitle": "Split budget across channels, estimate leads & revenue, compare ROAS — and see what it takes to break even.", "hero.disclaimer": "⚠ Planning estimates only — actual results vary. Projections are calculated from the inputs you enter, not guarantees. Front-end demo — sample data, runs locally, no live APIs.", "ticker.seo": "SEO / CONTENT", "ticker.social": "SOCIAL MEDIA", "ticker.ads": "PAID ADS", "ticker.email": "EMAIL MARKETING", "ticker.roas": "ROAS", "ticker.breakeven": "BREAK-EVEN", "ticker.estimates": "PLANNING ESTIMATES ONLY", "totals.title": "Plan Totals", "totals.live": "(Live)", "totals.ledger": "Ledger No. 07-A", "btn.export": "⬇ Export Summary (.txt)", "btn.reset": "Reset to Defaults", "channels.title": "Channels", "channels.hint": "Toggle each channel between <strong>CPC mode</strong> (CPC + conversion rate → leads) and <strong>Direct CPL</strong> (cost per lead). Everything recalculates live.", "compare.title": "Channel Comparison", "compare.hint": "Projected revenue and ROAS per channel (relative bars, live).", "alloc.title": "Budget Allocation Helper", "alloc.hint": "Enter a total monthly budget, then auto-allocate proportional to each channel's ROAS (minimum 10% kept per channel).", "alloc.label": "Total Monthly Budget (₹)", "btn.allocate": "Auto-Allocate by ROAS", "scenarios.title": "Scenarios", "scenarios.hint": "Save named plans in your browser (localStorage), then load or compare them.", "scenarios.placeholder": "e.g. Aggressive Ads Plan", "btn.saveScenario": "Save Scenario", "scenarios.compareTitle": "Compare Saved Scenarios", "how.title": "How the maths works", "how.1": "<strong>CPC mode:</strong> Clicks = Budget ÷ CPC → Leads = Clicks × Conversion Rate → Customers = Leads × Close Rate", "how.2": "<strong>Direct CPL mode:</strong> Leads = Budget ÷ Cost Per Lead → Customers = Leads × Close Rate", "how.3": "<strong>Revenue</strong> = Customers × Average Deal Value · <strong>ROAS</strong> = Revenue ÷ Budget · <strong>ROI</strong> = (Revenue − Budget) ÷ Budget", "how.4": "<strong>Break-even</strong> = Budget ÷ Deal Value (rounded up to whole customers)", "how.note": "Real campaigns also depend on creative, targeting, landing pages, seasonality and follow-up speed — treat these numbers as a planning starting point, then test with real spend.", "footer.main": "Built by Suryansh Thakur — front-end demo, runs entirely in your browser. Part of The Builder's Atlas.", "footer.sub": "Estimation tool — projections depend on your inputs.", "footer.back": "← Back to the Atlas", "footer.github": "GitHub repository", "footer.linksAria": "Atlas links", "footer.paletteAria": "Demo palette: Midnight Atlas and Daylight Atlas themes with Ledger Gold accent", "pal.bg": "Background", "pal.panel": "Panel", "pal.raised": "Raised", "pal.line": "Hairline", "pal.text": "Text", "pal.accent": "Ledger Gold accent", "channel.seo": "SEO / Content", "channel.social": "Social Media (Organic)", "channel.ads": "Paid Ads", "channel.email": "Email Marketing", "field.budget": "Monthly Budget (₹)", "field.inputMode": "Input mode", "field.cpcMode": "CPC mode", "field.cplMode": "Direct CPL", "field.cpc": "CPC (₹)", "field.convRate": "Conversion Rate %", "field.cpl": "Cost Per Lead (₹)", "field.closeRate": "Close Rate %", "field.dealValue": "Average Deal Value (₹)", "res.roas": "{v}× ROAS", "res.clicks": "Clicks", "res.leads": "Leads", "res.customers": "Customers", "res.revenue": "Revenue", "res.profit": "Profit", "res.costPerCustomer": "Cost / Customer", "be.one": "{name} breaks even at ≥ {n} customer/month at current deal value ({deal}). Projected: {proj}.", "be.many": "{name} breaks even at ≥ {n} customers/month at current deal value ({deal}). Projected: {proj}.", "be.empty": "Set budget & deal value to see break-even.", "tot.budget": "Total Budget", "tot.leads": "Total Leads", "tot.customers": "Customers", "tot.revenue": "Total Revenue", "tot.roas": "Blended ROAS", "tot.roi": "Overall ROI", "tot.profit": "Profit", "chart.roas": "{v}× ROAS", "chart.legend": "<span class=\"dot rev\"></span> Projected Revenue &nbsp; <span class=\"dot roas\"></span> ROAS (relative scale)", "allocTable.channel": "Channel", "allocTable.before": "Before", "allocTable.after": "After", "allocTable.change": "Change", "alloc.note": "Min 10% per channel kept. Remainder split proportional to ROAS.", "scenario.empty": "No saved scenarios yet. Name this plan and save it to compare.", "btn.load": "Load", "btn.delete": "Delete", "cmp.scenario": "Scenario", "cmp.budget": "Budget", "cmp.leads": "Leads", "cmp.revenue": "Revenue", "cmp.roas": "ROAS", "cmp.roi": "ROI", "alert.budget": "Enter a total budget greater than 0.", "scenario.defaultName": "Scenario {time}", "exp.title": "MARKETING CAMPAIGN ROI PLAN", "exp.generated": "Generated: {date}", "exp.disclaimer": "Planning estimates only — actual results vary. Projections depend on your inputs.", "exp.budget": "Budget", "exp.mode": "Mode", "exp.cpc": "CPC", "exp.conv": "Conv", "exp.cpl": "CPL", "exp.close": "Close", "exp.deal": "Deal", "exp.clicks": "Clicks", "exp.leads": "Leads", "exp.customers": "Customers", "exp.revenue": "Revenue", "exp.profit": "Profit", "exp.roas": "ROAS", "exp.costPerCustomer": "Cost/Customer", "exp.breakeven": "Break-even: >= {n} customers/month", "exp.totals": "=== TOTALS ===", "exp.totalBudget": "Total Budget", "exp.totalLeads": "Total Leads", "exp.totalRevenue": "Total Revenue", "exp.blendedRoas": "Blended ROAS", "exp.overallRoi": "Overall ROI", "exp.footer": "Built by Suryansh Thakur · Estimation tool — projections depend on your inputs."},ja:{"meta.title": "トレーディングデスク — マーケティングキャンペーンROIプランナー | スーリヤンシュ・タークル", "meta.description": "ビルダーズ・アトラスのワークショップ No. 7：SEO、SNS、広告、メールに予算を配分し、リード、売上、ROAS、損益分岐点を自分の入力から推定できます。フロントエンドデモ — 計画用の推定値です。", "meta.ogTitle": "トレーディングデスク — マーケティングキャンペーンROIプランナー", "meta.ogDescription": "SEO、SNS、広告、メールに予算を配分し、リード、売上、ROAS、損益分岐点を推定。フロントエンドデモ — 計画用の推定値です。", "meta.twTitle": "トレーディングデスク — マーケティングキャンペーンROIプランナー", "meta.twDescription": "SEO、SNS、広告、メールに予算を配分し、リード、売上、ROAS、損益分岐点を推定。フロントエンドデモ — 計画用の推定値です。", "meta.ogLocale": "ja_JP", "common.langEnAria": "言語を英語に切り替える", "common.langJaAria": "言語を日本語に切り替える", "common.language": "言語", "common.theme": "テーマ", "common.themeToDark": "ダークテーマに切り替える", "common.themeToLight": "ライトテーマに切り替える", "strip.text": "ワークショップ No. 7 — スーリヤンシュ・タークル制作 · ビルダーズ・アトラスの一部", "strip.back": "← アトラスへ戻る", "strip.monogram": "STコンパスのモノグラム", "hero.eyebrow": "ワークショップ No. 7 · トレーディングデスク", "hero.dateline": "フロントエンドデモ · サンプル入力 · ローカルで動作", "hero.title": "マーケティングキャンペーン <span class=\"grad\">ROIプランナー</span>", "hero.subtitle": "チャネルごとに予算を配分し、リードと売上を推定してROASを比較 — 損益分岐点に必要な条件も確認できます。", "hero.disclaimer": "⚠ 計画用の推定値です — 実際の結果は異なります。予測は入力値から計算されるもので、成果を保証するものではありません。フロントエンドデモ — サンプルデータ、ローカルで動作し、ライブAPIは使用しません。", "ticker.seo": "SEO／コンテンツ", "ticker.social": "SNS", "ticker.ads": "有料広告", "ticker.email": "メールマーケティング", "ticker.roas": "ROAS", "ticker.breakeven": "損益分岐点", "ticker.estimates": "計画用の推定値です", "totals.title": "計画の合計", "totals.live": "（ライブ）", "totals.ledger": "台帳 No. 07-A", "btn.export": "⬇ サマリーをエクスポート（.txt）", "btn.reset": "デフォルトに戻す", "channels.title": "チャネル", "channels.hint": "各チャネルを<strong>CPCモード</strong>（CPC＋コンバージョン率→リード）と<strong>CPL直接入力</strong>（リード単価）で切り替えられます。すべてリアルタイムで再計算されます。", "compare.title": "チャネル比較", "compare.hint": "チャネルごとの予測売上とROAS（相対バー、ライブ表示）。", "alloc.title": "予算配分ヘルパー", "alloc.hint": "月額予算の合計を入力すると、各チャネルのROASに比例して自動配分します（各チャネル最低10%を維持）。", "alloc.label": "月額予算の合計（₹）", "btn.allocate": "ROASで自動配分", "scenarios.title": "シナリオ", "scenarios.hint": "名前付きプランをブラウザ（localStorage）に保存し、読み込んだり比較したりできます。", "scenarios.placeholder": "例：広告重視プラン", "btn.saveScenario": "シナリオを保存", "scenarios.compareTitle": "保存済みシナリオの比較", "how.title": "計算方法", "how.1": "<strong>CPCモード：</strong>クリック数 ＝ 予算 ÷ CPC → リード数 ＝ クリック数 × コンバージョン率 → 顧客数 ＝ リード数 × 成約率", "how.2": "<strong>CPL直接入力モード：</strong>リード数 ＝ 予算 ÷ リード単価 → 顧客数 ＝ リード数 × 成約率", "how.3": "<strong>売上</strong> ＝ 顧客数 × 平均取引額 · <strong>ROAS</strong> ＝ 売上 ÷ 予算 · <strong>ROI</strong> ＝ （売上 − 予算）÷ 予算", "how.4": "<strong>損益分岐点</strong> ＝ 予算 ÷ 取引額（顧客数に切り上げ）", "how.note": "実際のキャンペーンはクリエイティブ、ターゲティング、ランディングページ、季節要因、フォローアップの速さにも左右されます。これらの数値は計画の出発点として扱い、実際の出稿で検証してください。", "footer.main": "スーリヤンシュ・タークル制作 — フロントエンドデモ、ブラウザ内だけで動作します。ビルダーズ・アトラスの一部です。", "footer.sub": "推定ツール — 予測は入力値に依存します。", "footer.back": "← アトラスへ戻る", "footer.github": "GitHubリポジトリ", "footer.linksAria": "アトラスのリンク", "footer.paletteAria": "デモのパレット：ミッドナイト・アトラスとデイライト・アトラスのテーマ、レジャーゴールドのアクセント", "pal.bg": "背景", "pal.panel": "パネル", "pal.raised": "浮き上がり", "pal.line": "細線", "pal.text": "テキスト", "pal.accent": "レジャーゴールドのアクセント", "channel.seo": "SEO／コンテンツ", "channel.social": "SNS（オーガニック）", "channel.ads": "有料広告", "channel.email": "メールマーケティング", "field.budget": "月額予算（₹）", "field.inputMode": "入力モード", "field.cpcMode": "CPCモード", "field.cplMode": "CPL直接入力", "field.cpc": "CPC（₹）", "field.convRate": "コンバージョン率 %", "field.cpl": "リード単価（₹）", "field.closeRate": "成約率 %", "field.dealValue": "平均取引額（₹）", "res.roas": "{v}× ROAS", "res.clicks": "クリック数", "res.leads": "リード数", "res.customers": "顧客数", "res.revenue": "売上", "res.profit": "利益", "res.costPerCustomer": "顧客獲得単価", "be.one": "{name}は現在の取引額（{deal}）で月{n}件以上の顧客で損益分岐点に達します。予測：{proj}件。", "be.many": "{name}は現在の取引額（{deal}）で月{n}件以上の顧客で損益分岐点に達します。予測：{proj}件。", "be.empty": "損益分岐点を表示するには予算と取引額を設定してください。", "tot.budget": "予算合計", "tot.leads": "リード合計", "tot.customers": "顧客数", "tot.revenue": "売上合計", "tot.roas": "統合ROAS", "tot.roi": "全体ROI", "tot.profit": "利益", "chart.roas": "{v}× ROAS", "chart.legend": "<span class=\"dot rev\"></span> 予測売上 &nbsp; <span class=\"dot roas\"></span> ROAS（相対スケール）", "allocTable.channel": "チャネル", "allocTable.before": "変更前", "allocTable.after": "変更後", "allocTable.change": "差額", "alloc.note": "各チャネル最低10%を維持し、残りをROASに比例して配分します。", "scenario.empty": "保存済みシナリオはまだありません。このプランに名前を付けて保存すると比較できます。", "btn.load": "読み込む", "btn.delete": "削除", "cmp.scenario": "シナリオ", "cmp.budget": "予算", "cmp.leads": "リード数", "cmp.revenue": "売上", "cmp.roas": "ROAS", "cmp.roi": "ROI", "alert.budget": "0より大きい予算合計を入力してください。", "scenario.defaultName": "シナリオ {time}", "exp.title": "マーケティングキャンペーンROIプラン", "exp.generated": "生成日時：{date}", "exp.disclaimer": "計画用の推定値です — 実際の結果は異なります。予測は入力値に依存します。", "exp.budget": "予算", "exp.mode": "モード", "exp.cpc": "CPC", "exp.conv": "コンバージョン率", "exp.cpl": "CPL", "exp.close": "成約率", "exp.deal": "取引額", "exp.clicks": "クリック数", "exp.leads": "リード数", "exp.customers": "顧客数", "exp.revenue": "売上", "exp.profit": "利益", "exp.roas": "ROAS", "exp.costPerCustomer": "顧客獲得単価", "exp.breakeven": "損益分岐点：月{n}件以上の顧客", "exp.totals": "=== 合計 ===", "exp.totalBudget": "予算合計", "exp.totalLeads": "リード合計", "exp.totalRevenue": "売上合計", "exp.blendedRoas": "統合ROAS", "exp.overallRoi": "全体ROI", "exp.footer": "スーリヤンシュ・タークル制作 · 推定ツール — 予測は入力値に依存します。"}};
var LD_JA = {"ld-app": {"@context": "https://schema.org", "@type": "SoftwareApplication", "name": "マーケティングキャンペーンROIプランナー", "applicationCategory": "BusinessApplication", "operatingSystem": "Web", "inLanguage": "ja", "author": {"@type": "Person", "name": "スーリヤンシュ・タークル", "alternateName": "Suryansh Thakur"}, "description": "SEO、SNS、有料広告、メールに予算を配分し、リード、売上、ROAS、損益分岐点を推定するフロントエンドデモ。計画用の推定値です。", "url": "https://beingcrazyasalways.github.io/campaign-roi-calculator/"}};

var listeners = [];
var ldEn = {};
function resolveLang(){
  try{
    var q = new URLSearchParams(location.search).get('lang');
    if(q==='ja'||q==='en'){ try{localStorage.setItem('atlas-lang',q);}catch(e){} return q; }
    var s = null; try{ s = localStorage.getItem('atlas-lang'); }catch(e){}
    if(s==='ja'||s==='en') return s;
    var nav = (navigator.language||'').toLowerCase();
    if(nav.indexOf('ja')===0) return 'ja';
  }catch(e){}
  return 'en';
}
var lang = document.documentElement.getAttribute('data-lang');
if(lang!=='ja'&&lang!=='en') lang = resolveLang();
function t(key, vars){
  var d = DICT[lang]||{};
  var s = (key in d) ? d[key] : (DICT.en[key]!==undefined ? DICT.en[key] : key);
  if(vars){ s = s.replace(/\{(\w+)\}/g, function(m,n){ return vars[n]!==undefined?String(vars[n]):m; }); }
  return s;
}
function applyAttrs(el){
  var spec = el.getAttribute('data-i18n-attr'); if(!spec) return;
  spec.split(';').forEach(function(pair){
    var i = pair.indexOf(':'); if(i<0) return;
    var attr = pair.slice(0,i).trim(), key = pair.slice(i+1).trim();
    if(attr&&key) el.setAttribute(attr, t(key));
  });
}
function applyMeta(root){
  root.querySelectorAll('[data-i18n-meta]').forEach(function(el){
    var key = el.getAttribute('data-i18n-meta');
    if(el.tagName==='TITLE'){ el.textContent = t(key); }
    else { el.setAttribute('content', t(key)); }
  });
}
function applyJsonLd(){
  Object.keys(LD_JA).forEach(function(id){
    var el = document.getElementById(id); if(!el) return;
    if(!(id in ldEn)) ldEn[id] = el.textContent;
    el.textContent = (lang==='ja') ? JSON.stringify(LD_JA[id]) : ldEn[id];
  });
}
function syncSwitcher(){
  document.querySelectorAll('.lang-btn').forEach(function(b){
    var bl = b.getAttribute('data-lang');
    b.setAttribute('aria-pressed', bl===lang ? 'true' : 'false');
    b.setAttribute('aria-label', t(bl==='ja' ? 'common.langJaAria' : 'common.langEnAria'));
  });
}
function apply(root){
  root = root || document;
  try{
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('data-lang', lang);
    root.querySelectorAll('[data-i18n]').forEach(function(el){ el.textContent = t(el.getAttribute('data-i18n')); });
    root.querySelectorAll('[data-i18n-html]').forEach(function(el){ el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    root.querySelectorAll('[data-i18n-attr]').forEach(applyAttrs);
    applyMeta(root);
    applyJsonLd();
    syncSwitcher();
  }catch(e){ /* never leave page broken: English static HTML remains */ }
}
function captureView(){
  var ae = document.activeElement; var focus = null;
  if(ae && ae !== document.body){
    focus = { id: ae.id || '', field: ae.getAttribute ? ae.getAttribute('data-field') : null,
      ticket: ae.getAttribute ? ae.getAttribute('data-ticket') : null,
      alertId: ae.getAttribute ? ae.getAttribute('data-id') : null,
      variant: ae.getAttribute ? ae.getAttribute('data-variant') : null, cardIndex: null };
    var card = ae.closest ? ae.closest('.channel-card') : null;
    if(card) focus.cardIndex = card.getAttribute('data-index');
    try{ focus.selStart = ae.selectionStart; focus.selEnd = ae.selectionEnd; }catch(e){}
  }
  return { x: window.scrollX || 0, y: window.scrollY || 0, focus: focus };
}
function restoreView(v){
  if(!v) return;
  var f = v.focus;
  if(f){
    var el = null;
    if(f.id) el = document.getElementById(f.id);
    if(!el && f.field && f.cardIndex !== null && f.cardIndex !== undefined){
      var card = document.querySelector('.channel-card[data-index="' + f.cardIndex + '"]');
      if(card) el = card.querySelector('[data-field="' + f.field + '"]');
    }
    if(!el && f.ticket) el = document.querySelector('[data-ticket="' + f.ticket + '"]');
    if(!el && f.alertId) el = document.querySelector('[data-id="' + f.alertId + '"]');
    if(!el && f.variant !== null && f.variant !== undefined) el = document.querySelector('[data-variant="' + f.variant + '"]');
    if(el && document.activeElement !== el){
      try{ el.focus({ preventScroll: true }); }catch(e){ try{ el.focus(); }catch(e2){} }
      try{ if(f.selStart !== undefined && el.setSelectionRange) el.setSelectionRange(f.selStart, f.selEnd); }catch(e){}
    }
  }
  try{ window.scrollTo(v.x, v.y); }catch(e){}
  if(window.requestAnimationFrame) requestAnimationFrame(function(){ try{ window.scrollTo(v.x, v.y); }catch(e){} });
}
function setLang(next){
  if(next!=='ja'&&next!=='en') return;
  var view = captureView();
  lang = next;
  try{ localStorage.setItem('atlas-lang', lang); }catch(e){}
  try{
    var u = new URL(location.href);
    u.searchParams.set('lang', lang);
    history.replaceState(null, '', u.toString());
  }catch(e){}
  apply(document);
  var ev; try{ ev = new CustomEvent('atlas:langchange', {detail:{lang:lang}}); }catch(e){ ev = document.createEvent('CustomEvent'); ev.initCustomEvent('atlas:langchange', true, false, {lang:lang}); }
  document.dispatchEvent(ev);
  var wev; try{ wev = new CustomEvent('atlas:langchange', {detail:{lang:lang}}); }catch(e){ wev = document.createEvent('CustomEvent'); wev.initCustomEvent('atlas:langchange', true, false, {lang:lang}); }
  window.dispatchEvent(wev);
  listeners.slice().forEach(function(fn){ try{ fn(lang); }catch(e){} });
  restoreView(view);
}
function onChange(fn){ if(typeof fn==='function') listeners.push(fn); }
document.addEventListener('click', function(e){
  var b = e.target && e.target.closest ? e.target.closest('.lang-btn') : null;
  if(b) setLang(b.getAttribute('data-lang'));
});
window.AtlasI18n = { get lang(){ return lang; }, t:t, setLang:setLang, apply:apply, onChange:onChange };
apply(document);
})();
