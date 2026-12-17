'use strict';
/* The Builder's Atlas — shared theme init (external so CSP script-src needs no 'unsafe-inline').
   Initial theme: stored choice (localStorage 'atlas-theme') -> prefers-color-scheme -> dark.
   Loaded in <head> before CSS paint to avoid FOUC; toggle wiring runs on DOMContentLoaded. */
(function () {
  var theme = 'dark';
  try {
    var stored = localStorage.getItem('atlas-theme');
    if (stored === 'light' || stored === 'dark') {
      theme = stored;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      theme = 'light';
    }
  } catch (e) { /* storage unavailable — keep dark default */ }
  document.documentElement.setAttribute('data-theme', theme);

  /* Early language: ?lang= -> stored 'atlas-lang' -> navigator ja -> en.
     Sets html lang/data-lang before first paint; i18n.js reads data-lang. */
  var lang = 'en';
  try {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'ja' || q === 'en') { lang = q; try { localStorage.setItem('atlas-lang', q); } catch (e) {} }
    else {
      var s = null; try { s = localStorage.getItem('atlas-lang'); } catch (e) {}
      if (s === 'ja' || s === 'en') lang = s;
      else if ((navigator.language || '').toLowerCase().indexOf('ja') === 0) lang = 'ja';
    }
  } catch (e) { /* keep en */ }
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('data-lang', lang);

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    function sync() {
      var light = document.documentElement.getAttribute('data-theme') === 'light';
      btn.setAttribute('aria-pressed', light ? 'true' : 'false');
      var ja = document.documentElement.getAttribute('data-lang') === 'ja';
      var label = light ? 'Switch to dark theme' : 'Switch to light theme';
      if (window.AtlasI18n) label = window.AtlasI18n.t(light ? 'common.themeToDark' : 'common.themeToLight');
      else if (ja) label = light ? 'ダークテーマに切り替える' : 'ライトテーマに切り替える';
      btn.setAttribute('aria-label', label);
    }
    document.addEventListener('atlas:langchange', sync);
    btn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('atlas-theme', next); } catch (e) { /* ignore */ }
      sync();
    });
    sync();
  });
})();

/* Atlas workshop visit registration.
   All Atlas demos share the beingcrazyasalways.github.io origin, so this
   records the visit in the hub's localStorage ('atlas-workshops': JSON array
   of slugs, 'atlas-domains': JSON array, 'atlas-badges': JSON array) exactly
   as the hub's seeWork() writes them. Direct/shared-link visits therefore
   count on the hub HUD and VISITED stamps, not only hub Live-Demo clicks.
   Fully defensive: any storage failure is ignored. */
(function () {
  try {
    var slug = 'campaign-roi-calculator', domain = 'social';
    function jread(key) {
      try { var v = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(v) ? v : []; }
      catch (e) { return []; }
    }
    function jwrite(key, arr) { try { localStorage.setItem(key, JSON.stringify(arr)); } catch (e) {} }
    var workshops = jread('atlas-workshops');
    if (workshops.indexOf(slug) < 0) { workshops.push(slug); jwrite('atlas-workshops', workshops); }
    var domains = jread('atlas-domains');
    if (domains.indexOf(domain) < 0) { domains.push(domain); jwrite('atlas-domains', domains); }
    var badges = jread('atlas-badges'), changed = false;
    if (badges.indexOf('Workshop Visitor') < 0) { badges.push('Workshop Visitor'); changed = true; }
    if (domains.length >= 4 && badges.indexOf('All Domains') < 0) { badges.push('All Domains'); changed = true; }
    if (changed) jwrite('atlas-badges', badges);
  } catch (e) { /* storage unavailable: demo unaffected */ }
})();
