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

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    function sync() {
      var light = document.documentElement.getAttribute('data-theme') === 'light';
      btn.setAttribute('aria-pressed', light ? 'true' : 'false');
      btn.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
    }
    btn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('atlas-theme', next); } catch (e) { /* ignore */ }
      sync();
    });
    sync();
  });
})();
