(function () {

  /* ── 1. APPLY SAVED THEME BEFORE PAINT (no flash) ── */
  var html = document.documentElement;
  function getSaved() { try { return localStorage.getItem('theme'); } catch(e) { return null; } }
  function setSaved(v) { try { localStorage.setItem('theme', v); } catch(e) {} }
  var saved = getSaved();
  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (saved === 'light') html.classList.add('light');

  /* ── 2. INJECT CSS ── */
  var css = [
    /* switch widget — only the body-level injected switch gets fixed positioning */
    'body > .theme-switch{position:fixed;top:18px;right:24px;z-index:9000;display:flex;align-items:center;gap:7px;}',
    '.theme-switch{display:flex;align-items:center;gap:7px;}',
    '@media(max-width:640px){body > .theme-switch{top:auto;bottom:24px;right:16px;background:var(--surface,#18181b);border:1px solid var(--border,#27272a);border-radius:999px;padding:6px 10px;box-shadow:0 4px 16px rgba(0,0,0,.3);}}',
    '.sw-icon{width:14px;height:14px;color:#71717a;transition:color .25s;flex-shrink:0;pointer-events:none;}',
    'html.light .sw-icon.si-moon{color:#a1a1aa;}',
    'html.light .sw-icon.si-sun{color:#f59e0b;}',
    '.sw-track{width:44px;height:24px;background:#1f1f23;border:1px solid #27272a;border-radius:100px;position:relative;padding:0;cursor:pointer;transition:background .3s,border-color .3s;flex-shrink:0;}',
    '.sw-track:hover{border-color:#71717a;}',
    'html.light .sw-track{background:#e4e4e7;border-color:#d4d4d8;}',
    'html.light .sw-track:hover{border-color:#a1a1aa;}',
    '.sw-thumb{position:absolute;top:3px;left:3px;width:16px;height:16px;background:#a1a1aa;border-radius:50%;transition:transform .3s cubic-bezier(.34,1.56,.64,1),background .3s;pointer-events:none;}',
    'html.light .sw-thumb{transform:translateX(20px);background:#09090b;}',

    /* light-mode variable overrides — works for both page designs */
    'html.light{--bg:#ffffff;--bg2:#f4f4f5;--surface:#fafafa;--surface2:#f0f0f1;--border:#e4e4e7;--border2:rgba(0,0,0,.07);--text:#09090b;--muted:#a1a1aa;--muted2:#52525b;--nav-bg:rgba(255,255,255,.85);--shadow:0 4px 24px rgba(0,0,0,.1);}',

    /* case-study page light overrides (those pages use different var names) */
    'html.light body{background:#ffffff;color:#09090b;}',
    'html.light nav{background:rgba(255,255,255,.9)!important;border-color:#e4e4e7!important;}',
    'html.light .section{background:transparent;}',
    'html.light .hero{background:transparent;}',
    'html.light .hero-h1{color:#09090b!important;-webkit-text-stroke:0!important;}',
    'html.light .hero-h1 em{-webkit-text-stroke:1px rgba(0,0,0,.15)!important;color:transparent!important;}',
    'html.light .hero-label{color:var(--accent,#9b5cf6);}',
    'html.light .meta-label{color:#a1a1aa;}',
    'html.light .meta-val{color:#09090b;}',
    'html.light .tldr{background:#f4f4f5!important;border-color:#e4e4e7!important;}',
    'html.light .tldr-label{color:#a1a1aa!important;}',
    'html.light .tldr-body{color:#52525b!important;}',
    'html.light .team-cell{background:#ffffff!important;border-color:#e4e4e7!important;}',
    'html.light .team-role{color:#a1a1aa!important;}',
    'html.light .team-name{color:#09090b!important;}',
    'html.light .sec-label{color:#a1a1aa!important;}',
    'html.light .sec-h{color:#09090b!important;}',
    'html.light .sec-body{color:#52525b!important;}',
    'html.light .card-row,html.light .prob-card,html.light .flow-step,html.light .decision-card{background:#f4f4f5!important;border-color:#e4e4e7!important;}',
    'html.light .card-row h3,html.light .prob-card h3,html.light .flow-step h3,html.light .decision-card h3{color:#09090b!important;}',
    'html.light .card-row p,html.light .prob-card p,html.light .flow-step p,html.light .decision-card p{color:#52525b!important;}',
    'html.light .impact-cell{background:#f4f4f5!important;border-color:#e4e4e7!important;}',
    'html.light .impact-l{color:#a1a1aa!important;}',
    'html.light .impact-desc{color:#52525b!important;}',
    'html.light .case-nav{background:#fafafa!important;border-color:#e4e4e7!important;}',
    'html.light .cnav-link{color:#52525b!important;}',
    'html.light .cnav-link:hover{color:#09090b!important;}',
    'html.light .back{color:#52525b!important;}',
    'html.light .logo{color:#09090b!important;}',
    'html.light .hero-noise{opacity:.06;}',
    'html.light .hero-glow{opacity:.4;}',

    /* smooth transitions on theme change */
    'body{transition:background .3s,color .3s!important;}',
  ].join('\n');

  var style = document.createElement('style');
  style.id = 'theme-shared-css';
  style.textContent = css;
  document.head.appendChild(style);

  /* ── 3. INJECT SWITCH HTML ── */
  function injectSwitch() {
    if (document.getElementById('themeSwitchShared') || document.getElementById('themeSwInline')) return;
    var wrap = document.createElement('div');
    wrap.className = 'theme-switch';
    wrap.id = 'themeSwitchShared';
    wrap.innerHTML = [
      '<svg class="sw-icon si-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">',
        '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
      '</svg>',
      '<button class="sw-track" id="themeToggleBtn" aria-label="Toggle light/dark mode">',
        '<div class="sw-thumb"></div>',
      '</button>',
      '<svg class="sw-icon si-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">',
        '<circle cx="12" cy="12" r="5"/>',
        '<line x1="12" y1="1" x2="12" y2="3"/>',
        '<line x1="12" y1="21" x2="12" y2="23"/>',
        '<line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>',
        '<line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>',
        '<line x1="1" y1="12" x2="3" y2="12"/>',
        '<line x1="21" y1="12" x2="23" y2="12"/>',
        '<line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>',
        '<line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
      '</svg>',
    ].join('');
    document.body.appendChild(wrap);

    document.getElementById('themeToggleBtn').addEventListener('click', function () {
      html.classList.toggle('light');
      setSaved(html.classList.contains('light') ? 'light' : 'dark');
    });
  }

  /* inject after DOM is ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectSwitch);
  } else {
    injectSwitch();
  }

})();
