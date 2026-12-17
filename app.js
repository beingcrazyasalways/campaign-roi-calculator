'use strict';

/* Pure calculation functions — safe against divide-by-zero */
function safeNum(v) {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function projectChannel(ch) {
  const budget = safeNum(ch && ch.budget);
  const mode = ch && ch.mode === 'cpl' ? 'cpl' : 'cpc';
  const cpc = safeNum(ch && ch.cpc);
  const cpl = safeNum(ch && ch.cpl);
  const conversionRate = safeNum(ch && ch.conversionRate);
  const closeRate = safeNum(ch && ch.closeRate);
  const dealValue = safeNum(ch && ch.dealValue);

  let clicks = 0;
  let leads = 0;
  if (mode === 'cpc') {
    clicks = cpc > 0 ? budget / cpc : 0;
    leads = clicks * (conversionRate / 100);
  } else {
    clicks = 0;
    leads = cpl > 0 ? budget / cpl : 0;
  }
  const customers = leads * (closeRate / 100);
  const revenue = customers * dealValue;
  const roas = budget > 0 ? revenue / budget : 0;
  const profit = revenue - budget;
  const costPerCustomer = customers > 0 ? budget / customers : 0;
  const costPerLead = leads > 0 ? budget / leads : 0;

  return {
    clicks: Number.isFinite(clicks) ? clicks : 0,
    leads: Number.isFinite(leads) ? leads : 0,
    customers: Number.isFinite(customers) ? customers : 0,
    revenue: Number.isFinite(revenue) ? revenue : 0,
    roas: Number.isFinite(roas) ? roas : 0,
    profit: Number.isFinite(profit) ? profit : 0,
    costPerCustomer: Number.isFinite(costPerCustomer) ? costPerCustomer : 0,
    costPerLead: Number.isFinite(costPerLead) ? costPerLead : 0
  };
}

function computeTotals(channels) {
  const list = Array.isArray(channels) ? channels : [];
  let totalBudget = 0, totalLeads = 0, totalCustomers = 0, totalRevenue = 0, totalClicks = 0;
  list.forEach(function (ch) {
    const p = projectChannel(ch);
    totalBudget += safeNum(ch && ch.budget);
    totalClicks += p.clicks;
    totalLeads += p.leads;
    totalCustomers += p.customers;
    totalRevenue += p.revenue;
  });
  const totalProfit = totalRevenue - totalBudget;
  const blendedROAS = totalBudget > 0 ? totalRevenue / totalBudget : 0;
  const roiPercent = totalBudget > 0 ? (totalProfit / totalBudget) * 100 : 0;
  return {
    totalBudget: totalBudget,
    totalClicks: totalClicks,
    totalLeads: totalLeads,
    totalCustomers: totalCustomers,
    totalRevenue: totalRevenue,
    totalProfit: totalProfit,
    blendedROAS: Number.isFinite(blendedROAS) ? blendedROAS : 0,
    roiPercent: Number.isFinite(roiPercent) ? roiPercent : 0,
    costPerCustomer: totalCustomers > 0 ? totalBudget / totalCustomers : 0
  };
}

function breakEvenCustomers(budget, dealValue) {
  const b = safeNum(budget), d = safeNum(dealValue);
  if (d <= 0 || b <= 0) return 0;
  return Math.ceil(b / d);
}

function breakEvenExact(budget, dealValue) {
  const b = safeNum(budget), d = safeNum(dealValue);
  return d > 0 ? b / d : 0;
}

function allocateByROAS(channels, totalBudget) {
  const list = Array.isArray(channels) ? channels : [];
  const total = safeNum(totalBudget);
  const n = list.length;
  if (n === 0 || total <= 0) return list.map(function () { return 0; });

  const minShare = 0.10; // 10% per channel
  const minTotal = minShare * n;
  // If n*10% >=100% (n>=10), fall back to equal split
  if (minTotal >= 1) {
    const each = total / n;
    return list.map(function () { return each; });
  }
  const roasList = list.map(function (ch) { return projectChannel(ch).roas; });
  const sumROAS = roasList.reduce(function (a, b) { return a + b; }, 0);
  const remaining = total * (1 - minTotal);
  const base = total * minShare;

  let allocations;
  if (sumROAS <= 0) {
    const eachExtra = remaining / n;
    allocations = list.map(function () { return base + eachExtra; });
  } else {
    allocations = roasList.map(function (r) { return base + remaining * (r / sumROAS); });
  }
  // Rounding fix: adjust last element so sum exactly equals total (within float)
  const sum = allocations.reduce(function (a, b) { return a + b; }, 0);
  const diff = total - sum;
  if (allocations.length > 0) allocations[allocations.length - 1] += diff;
  return allocations.map(function (v) { return Number.isFinite(v) && v > 0 ? v : 0; });
}

function formatINR(v) {
  const n = Number(v);
  if (!Number.isFinite(n)) return '₹0';
  return '₹' + Math.round(n).toLocaleString('en-IN');
}
function formatNum(v, digits) {
  const n = Number(v);
  if (!Number.isFinite(n)) return '0';
  return n.toLocaleString('en-IN', { maximumFractionDigits: digits == null ? 1 : digits, minimumFractionDigits: 0 });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { projectChannel, computeTotals, breakEvenCustomers, breakEvenExact, allocateByROAS, formatINR, formatNum, safeNum };
}

/* ---------------- Browser UI ---------------- */
if (typeof document !== 'undefined') {
  const CHANNEL_DEFS = [
    { id: 'seo', name: 'SEO / Content', icon: '🔍', budget: 15000, mode: 'cpc', cpc: 30, cpl: 800, conversionRate: 3, closeRate: 25, dealValue: 30000 },
    { id: 'social', name: 'Social Media (Organic)', icon: '📱', budget: 10000, mode: 'cpc', cpc: 25, cpl: 600, conversionRate: 2.5, closeRate: 15, dealValue: 25000 },
    { id: 'ads', name: 'Paid Ads', icon: '🎯', budget: 30000, mode: 'cpc', cpc: 45, cpl: 1100, conversionRate: 4, closeRate: 20, dealValue: 30000 },
    { id: 'email', name: 'Email Marketing', icon: '✉️', budget: 5000, mode: 'cpl', cpc: 15, cpl: 250, conversionRate: 6, closeRate: 30, dealValue: 35000 }
  ];
  let channels = CHANNEL_DEFS.map(c => ({ ...c }));
  let lastAllocation = null; // {before:[], after:[]}

  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));

  function buildChannelCards() {
    const wrap = $('#channels');
    wrap.innerHTML = channels.map((ch, i) => `
    <article class="card channel-card" data-index="${i}">
      <div class="channel-head"><span class="ch-icon">${ch.icon}</span><h3>${ch.name}</h3><span class="roas-badge" data-roas>—</span></div>
      <label>Monthly Budget (₹)<input type="number" min="0" step="500" data-field="budget" value="${ch.budget}"></label>
      <div class="mode-toggle" role="group" aria-label="Input mode">
        <button type="button" data-mode="cpc" class="${ch.mode==='cpc'?'active':''}">CPC mode</button>
        <button type="button" data-mode="cpl" class="${ch.mode==='cpl'?'active':''}">Direct CPL</button>
      </div>
      <div class="grid2">
        <label class="cpc-field">CPC (₹)<input type="number" min="0" step="1" data-field="cpc" value="${ch.cpc}"></label>
        <label class="cpc-field">Conversion Rate %<input type="number" min="0" step="0.1" data-field="conversionRate" value="${ch.conversionRate}"></label>
        <label class="cpl-field">Cost Per Lead (₹)<input type="number" min="0" step="10" data-field="cpl" value="${ch.cpl}"></label>
        <label>Close Rate %<input type="number" min="0" step="0.5" data-field="closeRate" value="${ch.closeRate}"></label>
        <label>Average Deal Value (₹)<input type="number" min="0" step="500" data-field="dealValue" value="${ch.dealValue}"></label>
      </div>
      <div class="channel-results" data-results></div>
      <p class="breakeven" data-breakeven></p>
    </article>`).join('');

    $$('.channel-card').forEach(card => {
      const i = Number(card.dataset.index);
      $$('input[data-field]', card).forEach(inp => {
        inp.addEventListener('input', () => {
          channels[i][inp.dataset.field] = Number(inp.value) || 0;
          render();
        });
      });
      $$('.mode-toggle button', card).forEach(btn => {
        btn.addEventListener('click', () => {
          channels[i].mode = btn.dataset.mode;
          buildChannelCards(); render();
        });
      });
      // toggle field visibility
      const mode = channels[i].mode;
      $$('.cpc-field', card).forEach(el => el.style.display = mode === 'cpc' ? '' : 'none');
      $$('.cpl-field', card).forEach(el => el.style.display = mode === 'cpl' ? '' : 'none');
    });
  }

  function render() {
    const projections = channels.map(projectChannel);
    const totals = computeTotals(channels);

    // per-channel results
    $$('.channel-card').forEach((card, i) => {
      const p = projections[i], ch = channels[i];
      $('[data-roas]', card).textContent = p.roas.toFixed(2) + '× ROAS';
      $('[data-roas]', card).className = 'roas-badge ' + (p.roas >= 1 ? 'good' : 'bad');
      $('[data-results]', card).innerHTML = `
        ${ch.mode==='cpc' ? `<div><span>Clicks</span><strong>${formatNum(p.clicks,0)}</strong></div>` : ''}
        <div><span>Leads</span><strong>${formatNum(p.leads,1)}</strong></div>
        <div><span>Customers</span><strong>${formatNum(p.customers,1)}</strong></div>
        <div><span>Revenue</span><strong>${formatINR(p.revenue)}</strong></div>
        <div><span>Profit</span><strong class="${p.profit>=0?'pos':'neg'}">${formatINR(p.profit)}</strong></div>
        <div><span>Cost / Customer</span><strong>${p.customers>0?formatINR(p.costPerCustomer):'—'}</strong></div>`;
      const be = breakEvenCustomers(ch.budget, ch.dealValue);
      $('[data-breakeven]', card).textContent = ch.budget>0 && ch.dealValue>0
        ? `${ch.name} breaks even at ≥ ${be} customer${be===1?'':'s'}/month at current deal value (${formatINR(ch.dealValue)}). Projected: ${formatNum(p.customers,1)}.`
        : 'Set budget & deal value to see break-even.';
    });

    // totals
    $('#totals').innerHTML = `
      <div><span>Total Budget</span><strong>${formatINR(totals.totalBudget)}</strong></div>
      <div><span>Total Leads</span><strong>${formatNum(totals.totalLeads,1)}</strong></div>
      <div><span>Customers</span><strong>${formatNum(totals.totalCustomers,1)}</strong></div>
      <div><span>Total Revenue</span><strong>${formatINR(totals.totalRevenue)}</strong></div>
      <div><span>Blended ROAS</span><strong>${totals.blendedROAS.toFixed(2)}×</strong></div>
      <div><span>Overall ROI</span><strong class="${totals.roiPercent>=0?'pos':'neg'}">${totals.roiPercent.toFixed(1)}%</strong></div>
      <div><span>Profit</span><strong class="${totals.totalProfit>=0?'pos':'neg'}">${formatINR(totals.totalProfit)}</strong></div>`;

    // chart: revenue bars + ROAS bars
    const maxRev = Math.max(...projections.map(p => p.revenue), 1);
    const maxROAS = Math.max(...projections.map(p => p.roas), 1);
    $('#chart').innerHTML = channels.map((ch, i) => {
      const p = projections[i];
      return `<div class="chart-row">
        <div class="chart-label">${ch.icon} ${ch.name}</div>
        <div class="bar-group">
          <div class="bar-track"><div class="bar rev" style="width:${(p.revenue/maxRev*100).toFixed(1)}%"></div><span>${formatINR(p.revenue)}</span></div>
          <div class="bar-track"><div class="bar roas" style="width:${(p.roas/maxROAS*100).toFixed(1)}%"></div><span>${p.roas.toFixed(2)}× ROAS</span></div>
        </div></div>`;
    }).join('') + `<p class="chart-legend"><span class="dot rev"></span> Projected Revenue &nbsp; <span class="dot roas"></span> ROAS (relative scale)</p>`;

    // allocation before/after
    if (lastAllocation) {
      $('#alloc-result').innerHTML = `<table class="mini-table"><thead><tr><th>Channel</th><th>Before</th><th>After</th><th>Change</th></tr></thead><tbody>` +
        channels.map((ch,i)=>`<tr><td>${ch.name}</td><td>${formatINR(lastAllocation.before[i])}</td><td>${formatINR(lastAllocation.after[i])}</td><td class="${lastAllocation.after[i]-lastAllocation.before[i]>=0?'pos':'neg'}">${lastAllocation.after[i]-lastAllocation.before[i]>=0?'+':''}${formatINR(lastAllocation.after[i]-lastAllocation.before[i])}</td></tr>`).join('') +
        `</tbody></table><p class="hint">Min 10% per channel kept. Remainder split proportional to ROAS.</p>`;
    }

    renderScenarios();
  }

  /* Scenarios */
  const LS_KEY = 'campaign-roi-scenarios';
  function loadScenarios() { try { return JSON.parse(localStorage.getItem(LS_KEY)) || []; } catch(e){ return []; } }
  function saveScenarios(s){ localStorage.setItem(LS_KEY, JSON.stringify(s)); }

  function renderScenarios() {
    const scenarios = loadScenarios();
    const list = $('#scenario-list');
    if (!scenarios.length) { list.innerHTML = '<p class="hint">No saved scenarios yet. Name this plan and save it to compare.</p>'; $('#scenario-compare').innerHTML=''; return; }
    list.innerHTML = scenarios.map((s,idx)=>`<div class="scenario-item"><strong>${escapeHtml(s.name)}</strong><span>${new Date(s.savedAt).toLocaleDateString('en-IN')}</span><button data-load="${idx}">Load</button><button data-del="${idx}" class="danger">Delete</button></div>`).join('');
    $$('[data-load]', list).forEach(b=>b.addEventListener('click',()=>{ channels = JSON.parse(JSON.stringify(scenarios[Number(b.dataset.load)].channels)); lastAllocation=null; $('#alloc-result').innerHTML=''; buildChannelCards(); render(); }));
    $$('[data-del]', list).forEach(b=>b.addEventListener('click',()=>{ scenarios.splice(Number(b.dataset.del),1); saveScenarios(scenarios); render(); }));

    $('#scenario-compare').innerHTML = `<table class="mini-table"><thead><tr><th>Scenario</th><th>Budget</th><th>Leads</th><th>Revenue</th><th>ROAS</th><th>ROI</th></tr></thead><tbody>` +
      scenarios.map(s=>{ const t=computeTotals(s.channels); return `<tr><td>${escapeHtml(s.name)}</td><td>${formatINR(t.totalBudget)}</td><td>${formatNum(t.totalLeads,1)}</td><td>${formatINR(t.totalRevenue)}</td><td>${t.blendedROAS.toFixed(2)}×</td><td>${t.roiPercent.toFixed(1)}%</td></tr>`; }).join('') +
      `</tbody></table>`;
  }
  function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

  function exportReport() {
    const totals = computeTotals(channels);
    const lines = [];
    lines.push('MARKETING CAMPAIGN ROI PLAN');
    lines.push('Generated: ' + new Date().toLocaleString('en-IN'));
    lines.push('Planning estimates only — actual results vary. Projections depend on your inputs.');
    lines.push('');
    channels.forEach(ch=>{
      const p=projectChannel(ch);
      lines.push('--- ' + ch.name + ' ---');
      lines.push(`Budget: ${formatINR(ch.budget)} | Mode: ${ch.mode.toUpperCase()}${ch.mode==='cpc'?` | CPC: ${formatINR(ch.cpc)} | Conv: ${ch.conversionRate}%`:` | CPL: ${formatINR(ch.cpl)}`} | Close: ${ch.closeRate}% | Deal: ${formatINR(ch.dealValue)}`);
      lines.push(`Clicks: ${formatNum(p.clicks,0)} | Leads: ${formatNum(p.leads,1)} | Customers: ${formatNum(p.customers,1)}`);
      lines.push(`Revenue: ${formatINR(p.revenue)} | Profit: ${formatINR(p.profit)} | ROAS: ${p.roas.toFixed(2)}x | Cost/Customer: ${p.customers>0?formatINR(p.costPerCustomer):'-'}`);
      lines.push(`Break-even: >= ${breakEvenCustomers(ch.budget,ch.dealValue)} customers/month`);
      lines.push('');
    });
    lines.push('=== TOTALS ===');
    lines.push(`Total Budget: ${formatINR(totals.totalBudget)}`);
    lines.push(`Total Leads: ${formatNum(totals.totalLeads,1)} | Customers: ${formatNum(totals.totalCustomers,1)}`);
    lines.push(`Total Revenue: ${formatINR(totals.totalRevenue)} | Profit: ${formatINR(totals.totalProfit)}`);
    lines.push(`Blended ROAS: ${totals.blendedROAS.toFixed(2)}x | Overall ROI: ${totals.roiPercent.toFixed(1)}%`);
    lines.push('');
    lines.push('Built by Suryansh Thakur · Estimation tool — projections depend on your inputs.');
    const blob = new Blob([lines.join('\n')], {type:'text/plain'});
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='campaign-roi-plan.txt'; a.click(); URL.revokeObjectURL(a.href);
  }

  document.addEventListener('DOMContentLoaded', () => {
    buildChannelCards();
    $('#total-budget-input').value = channels.reduce((a,c)=>a+c.budget,0);
    render();

    $('#auto-allocate').addEventListener('click', () => {
      const total = Number($('#total-budget-input').value) || 0;
      if (total <= 0) { alert('Enter a total budget greater than 0.'); return; }
      const before = channels.map(c=>c.budget);
      const after = allocateByROAS(channels, total);
      lastAllocation = { before, after };
      channels.forEach((c,i)=> c.budget = Math.round(after[i]));
      // fix rounding drift on last channel
      const drift = total - channels.reduce((a,c)=>a+c.budget,0);
      channels[channels.length-1].budget += drift;
      lastAllocation.after = channels.map(c=>c.budget);
      buildChannelCards(); render();
    });

    $('#save-scenario').addEventListener('click', () => {
      const name = $('#scenario-name').value.trim() || ('Scenario ' + new Date().toLocaleTimeString('en-IN'));
      const scenarios = loadScenarios();
      scenarios.push({ name, savedAt: Date.now(), channels: JSON.parse(JSON.stringify(channels)) });
      saveScenarios(scenarios);
      $('#scenario-name').value='';
      render();
    });

    $('#export-btn').addEventListener('click', exportReport);
    $('#reset-btn').addEventListener('click', () => { channels = CHANNEL_DEFS.map(c=>({...c})); lastAllocation=null; $('#alloc-result').innerHTML=''; $('#total-budget-input').value=channels.reduce((a,c)=>a+c.budget,0); buildChannelCards(); render(); });
  });
}
