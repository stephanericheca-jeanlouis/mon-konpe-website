/* ============================================================
   Mon Konpè — Application (rendering & routing)
   Depends on: config.js, i18n.js (loaded before this file)
   ============================================================ */
(function () {
  var LOGO = 'images/logo.png';
  var state = { lang: 'ht', hc: false, big: false, view: 'home' };

  function store(k, v) { try { if (v === undefined) return localStorage.getItem('konpe_' + k); localStorage.setItem('konpe_' + k, v); } catch (e) { return null; } }
  (function loadPrefs() {
    var l = store('lang'); if (l === 'ht' || l === 'fr' || l === 'en') state.lang = l;
    if (store('hc') === '1') state.hc = true;
    if (store('big') === '1') state.big = true;
  })();

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function T() { return Object.assign({}, DICT[state.lang], EXTRA[state.lang]); }

  function mix(a, b, p) {
    function h(s) { return [1, 3, 5].map(function (i) { return parseInt(s.slice(i, i + 2), 16); }); }
    var A = h(a), B = h(b);
    return '#' + A.map(function (v, i) { return Math.round(v * (1 - p) + B[i] * p).toString(16).padStart(2, '0'); }).join('');
  }

  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function isDark() { return !!(mq && mq.matches); }

  function palette() {
    if (state.hc) return { bg: '#FFFFFF', surface: '#FFFFFF', fg: '#000000', muted: '#1F1F1F', line: '#000000', accent: '#0B2A8F', onaccent: '#FFFFFF', soft: '#E6ECFF', red: '#B3001B', onred: '#FFFFFF', navy: '#0B1F6B', band: '#000000', onband: '#FFFFFF' };
    var acc = '#1D518B';
    if (isDark()) {
      var a = mix(acc, '#FFFFFF', 0.55);
      return { bg: '#0A1224', surface: '#111C38', fg: '#EAF0FF', muted: '#A5B2D0', line: '#233157', accent: a, onaccent: '#0A1224', soft: mix(a, '#0A1224', 0.8), red: '#FF6177', onred: '#0A1224', navy: '#EAF0FF', band: '#111C38', onband: '#EAF0FF' };
    }
    return { bg: '#F5F7FC', surface: '#FFFFFF', fg: '#0F1A35', muted: '#55627F', line: '#D8DFEE', accent: acc, onaccent: '#FFFFFF', soft: mix(acc, '#FFFFFF', 0.9), red: '#E22940', onred: '#FFFFFF', navy: '#13308B', band: '#0F1F4D', onband: '#EAF0FF' };
  }

  function applyTheme() {
    var p = palette(), r = document.documentElement.style;
    Object.keys(p).forEach(function (k) { r.setProperty('--' + k, p[k]); });
    document.body.style.zoom = state.big ? '1.15' : '1';
    document.documentElement.lang = state.lang;
  }

  function wordmark() { return '<span style="color:var(--navy)">Mon</span> <span style="color:var(--red)">Konpè</span>'; }

  function chipClass(k) {
    if (k === 'ok') {
      if (state.hc) return 'status-chip status-chip--ok-hc';
      return isDark() ? 'status-chip status-chip--ok-dark' : 'status-chip status-chip--ok';
    }
    if (k === 'wip') return 'status-chip status-chip--wip';
    return 'status-chip status-chip--plan';
  }

  function pill(on) { return on ? 'background:var(--accent);color:var(--onaccent)' : 'background:transparent;color:var(--muted)'; }
  var ON = 'background:var(--accent);color:var(--onaccent);border-color:var(--accent)';

  /* ----- Header ----- */
  function header(t) {
    var nav = t.nav.map(function (n) { return '<button class="nb" data-act="go" data-id="' + n[0] + '">' + esc(n[1]) + '</button>'; }).join('');
    function lb(code) { return '<button class="lb" data-act="lang" data-id="' + code + '" aria-pressed="' + (state.lang === code) + '" style="' + pill(state.lang === code) + '">' + code.toUpperCase() + '</button>'; }
    return '<header class="site-header">' +
      '<div class="header-inner">' +
      '<button data-act="home" aria-label="Mon Konpè" class="header-brand">' +
      '<img src="' + LOGO + '" alt="" width="48" height="48">' +
      '<span class="header-brand-text">' + wordmark() + '</span></button>' +
      '<nav aria-label="Menu" class="header-nav">' + nav + '</nav>' +
      '<div class="header-controls">' +
      '<div role="group" aria-label="Lang / Langue / Language" class="lang-group">' + lb('ht') + lb('fr') + lb('en') + '</div>' +
      '<button class="tb" data-act="hc" aria-pressed="' + state.hc + '" aria-label="' + esc(t.hcLabel) + '" title="' + esc(t.hcLabel) + '" style="' + (state.hc ? ON : '') + '"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 2a8 8 0 0 1 0 16z" fill="currentColor"/></svg></button>' +
      '<button class="tb" data-act="big" aria-pressed="' + state.big + '" aria-label="' + esc(t.bigLabel) + '" title="' + esc(t.bigLabel) + '" style="' + (state.big ? ON : '') + '">A+</button>' +
      '<button class="btn btn-p header-dl-btn" data-act="go" data-id="install">' + esc(t.dl) + '</button>' +
      '</div></div></header>';
  }

  /* ----- Hero ----- */
  function hero(t) {
    var kreyol = ['Rele Jean.', 'Ou vle m rele Jean? Di wi oswa non.', 'Wi.', 'Dakò. M ap rele Jean kounye a.'];
    var dialog = kreyol.map(function (k, i) {
      var user = i % 2 === 0, tr = t.dlgTr ? t.dlgTr[i] : '';
      var cls = user ? 'demo-bubble demo-bubble--user' : 'demo-bubble demo-bubble--bot';
      return '<div class="' + cls + '">' +
        (user ? '<span class="demo-bubble-sender">' + esc(t.you) + '</span>' : '<img src="' + LOGO + '" alt="Konpè" width="24" height="24">') +
        '<span class="demo-bubble-text">' + esc(k) + '</span>' +
        (tr ? '<span class="demo-bubble-tr">' + esc(tr) + '</span>' : '') + '</div>';
    }).join('');

    var bars = '';
    for (var i = 0; i < 30; i++) {
      var h = Math.round(8 + Math.abs(Math.sin(i * 0.62)) * 34 + (i % 3) * 3);
      bars += '<span class="demo-bar" style="height:' + h + 'px;animation-delay:' + (i * 0.05).toFixed(2) + 's"></span>';
    }

    var chips = t.chips.map(function (c) { return '<li class="hero-chip"><span class="hero-chip-dot" aria-hidden="true"></span>' + esc(c) + '</li>'; }).join('');

    return '<section class="hero"><div class="hero-inner">' +
      '<div class="hero-content">' +
      '<div class="hero-logo"><img src="' + LOGO + '" alt="" width="92" height="92"><span class="hero-logo-text">' + wordmark() + '</span></div>' +
      '<span class="hero-eyebrow">' + esc(t.eyebrow) + '</span>' +
      '<h1>' + esc(t.h1) + '</h1>' +
      '<p class="hero-lede">' + esc(t.lede) + '</p>' +
      '<div class="hero-actions"><button class="btn btn-p" data-act="go" data-id="install">' + esc(t.cta1) + '</button><button class="btn btn-g" data-act="go" data-id="how">' + esc(t.cta2) + '</button></div>' +
      '<ul class="hero-chips">' + chips + '</ul></div>' +
      '<div class="demo-card"><div class="demo-card-inner">' +
      '<div class="demo-header"><span class="demo-brand"><img src="' + LOGO + '" alt="" width="30" height="30">' + wordmark() + '</span>' +
      '<span class="demo-status"><span class="demo-pulse" aria-hidden="true"></span>' + esc(t.listening) + '</span></div>' +
      '<div class="demo-waveform" aria-hidden="true">' + bars + '</div>' +
      '<span class="demo-label">' + esc(t.demo) + '</span>' +
      '<div class="demo-dialog">' + dialog + '</div></div></div></div></section>';
  }

  /* ----- Problem ----- */
  function problem(t) {
    var items = t.prob.map(function (p) { return '<div class="problem-card"><h3>' + esc(p.t) + '</h3><p class="text-muted">' + esc(p.d) + '</p></div>'; }).join('');
    return '<section id="problem" class="section-padded section-bg"><div class="container" style="display:flex;flex-direction:column;gap:40px">' +
      '<div class="max-w-prose flex-col" style="gap:16px"><h2 class="section-heading">' + esc(t.probTitle) + '</h2><p class="font-body-lg text-muted">' + esc(t.probIntro) + '</p></div>' +
      '<div class="problem-cards">' + items + '</div><p class="problem-note">' + esc(t.probNote) + '</p></div></section>';
  }

  /* ----- How ----- */
  function how(t) {
    var items = t.steps.map(function (s, i) { return '<li class="step-item"><span class="step-number" aria-hidden="true">' + (i + 1) + '</span><h3>' + esc(s.t) + '</h3><p class="text-muted">' + esc(s.d) + '</p></li>'; }).join('');
    return '<section id="how" class="section-padded-lg"><div class="container" style="display:flex;flex-direction:column;gap:44px"><h2 class="section-heading" style="max-width:18em">' + esc(t.howTitle) + '</h2><ol class="steps-list">' + items + '</ol></div></section>';
  }

  /* ----- Features ----- */
  function features(t) {
    var feats = t.feats.map(function (f) { return '<li class="feature-item"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><span>' + esc(f) + '</span></li>'; }).join('');
    var labels = { ok: t.sOk, wip: t.sWip, plan: t.sPlan };
    var status = t.status.map(function (x) { return '<li class="status-item"><span class="status-item-label">' + esc(x[0]) + '</span><span class="' + chipClass(x[1]) + '">' + esc(labels[x[1]]) + '</span></li>'; }).join('');
    var limits = t.limits.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('');
    return '<section id="features" class="section-padded section-bg"><div class="container" style="display:flex;flex-direction:column;gap:56px">' +
      '<div class="features-layout"><div class="features-intro"><h2 class="section-heading">' + esc(t.featTitle) + '</h2><p class="text-muted">' + esc(t.featNote) + '</p></div>' +
      '<ul class="features-list">' + feats + '</ul></div>' +
      '<div id="status" class="status-section"><div class="flex-col gap-sm"><h3 style="font-weight:800;font-size:28px">' + esc(t.statusTitle) + '</h3><p class="text-muted">' + esc(t.statusIntro) + '</p></div>' +
      '<ul class="status-list">' + status + '</ul>' +
      '<div class="limits-box"><h3>' + esc(t.limitsTitle) + '</h3><ul>' + limits + '</ul></div></div></div></section>';
  }

  /* ----- Jury ----- */
  function jury(t) {
    var items = t.jury.map(function (j) { return '<article class="jury-card"><h3>' + esc(j.q) + '</h3><p class="text-muted">' + esc(j.a) + '</p></article>'; }).join('');
    return '<section id="jury" class="section-padded-lg"><div class="container" style="display:flex;flex-direction:column;gap:40px"><div class="max-w-prose flex-col gap-md"><h2 class="section-heading">' + esc(t.juryTitle) + '</h2><p class="font-body-lg text-muted">' + esc(t.juryIntro) + '</p></div><div class="jury-cards">' + items + '</div></div></section>';
  }

  /* ----- Security ----- */
  function security(t) {
    var secColor = state.hc ? '#FFFFFF' : '#C5D0EA';
    var items = t.sec.map(function (s) { return '<div class="security-card"><h3>' + esc(s.t) + '</h3><p style="color:' + secColor + '">' + esc(s.d) + '</p></div>'; }).join('');
    return '<section id="security" class="security-section"><div class="container" style="display:flex;flex-direction:column;gap:44px"><h2 class="section-heading" style="max-width:16em">' + esc(t.secTitle) + '</h2><div class="security-cards">' + items + '</div></div></section>';
  }

  /* ----- Install ----- */
  function install(t) {
    var meta = [[t.mVer, t.proto], [t.mPlat, 'Android'], [t.mSize, CONFIG.APK_SIZE || '—'], ['SHA-256', CONFIG.APK_SHA256 || '—']].map(function (m) {
      return '<div class="install-meta-row"><dt>' + esc(m[0]) + '</dt><dd>' + esc(m[1]) + '</dd></div>';
    }).join('');
    var btn = CONFIG.APK_URL
      ? '<a class="btn btn-p install-btn-lg" href="' + esc(CONFIG.APK_URL) + '">' + esc(t.apk) + '</a>'
      : '<span class="btn btn-p install-btn-lg install-btn-disabled" role="link" aria-disabled="true">' + esc(t.soon) + '</span>';
    var steps = t.install.map(function (i) { return '<li style="padding-left:6px">' + esc(i) + '</li>'; }).join('');
    var perms = t.perms.map(function (p) { return '<tr><th scope="row">' + esc(p[0]) + '</th><td>' + esc(p[1]) + '</td></tr>'; }).join('');
    return '<section id="install" class="section-padded-lg"><div class="container" style="display:flex;flex-direction:column;gap:40px">' +
      '<div class="max-w-prose flex-col gap-md"><h2 class="section-heading">' + esc(t.instTitle) + '</h2><p class="font-body-lg text-muted">' + esc(t.instIntro) + '</p></div>' +
      '<div class="install-box">' +
      '<div class="install-left">' + btn + '<dl class="install-meta">' + meta + '</dl></div>' +
      '<div class="install-right"><h3>' + esc(t.instSteps) + '</h3><ol>' + steps + '</ol>' +
      '<p class="install-warn"><strong style="color:var(--red)">' + esc(t.warnLead) + '</strong> ' + esc(t.warn) + '</p></div></div>' +
      '<div style="display:flex;flex-direction:column;gap:16px"><h3 style="font-weight:700;font-size:22px">' + esc(t.permTitle) + '</h3><div style="overflow-x:auto"><table class="perms-table"><tbody>' + perms + '</tbody></table></div></div></div></section>';
  }

  /* ----- FAQ ----- */
  function faq(t) {
    var items = t.faq.map(function (q) { return '<details><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>'; }).join('');
    return '<section id="faq" class="faq-section"><div class="faq-inner"><h2 class="section-heading">' + esc(t.faqTitle) + '</h2><div>' + items + '</div></div></section>';
  }

  /* ----- Team ----- */
  function team(t) {
    var cards = PEOPLE.map(function (p, i) {
      var r = t.roles[i];
      var photo = p.photo
        ? '<img src="' + esc(p.photo) + '" alt="' + esc(p.name) + '" loading="lazy">'
        : '<span class="team-card-initials" aria-hidden="true">' + esc(p.ini) + '</span><span class="team-card-photo-soon">' + esc(t.photoSoon) + '</span>';
      return '<article class="team-card">' +
        '<div class="team-card-photo">' + photo + '</div>' +
        '<div class="team-card-info"><h2>' + esc(p.name) + '</h2><span class="team-card-role">' + esc(r[0]) + '</span></div>' +
        '<p class="text-muted">' + esc(r[1]) + '</p>' +
        '<ul class="team-card-links">' +
        '<li><a class="lk" href="' + esc(p.github) + '" target="_blank" rel="noopener noreferrer">GitHub</a></li>' +
        '<li><a class="lk" href="' + esc(p.linkedin) + '" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>' +
        '<li><a href="mailto:' + esc(p.email) + '">' + esc(p.email) + '</a></li></ul></article>';
    }).join('');
    var repo = CONFIG.REPO_URL
      ? '<div class="repo-box"><div class="repo-box-info"><h2>' + esc(t.repoTitle) + '</h2><p class="text-muted">' + esc(t.repoText) + '</p></div><a class="btn btn-g" href="' + esc(CONFIG.REPO_URL) + '" target="_blank" rel="noopener noreferrer">GitHub</a></div>'
      : '';
    return '<div class="page-section"><div class="page-inner">' +
      '<div class="page-header"><button data-act="home" class="lk back-btn">&larr; ' + esc(t.back) + '</button>' +
      '<h1>' + esc(t.teamTitle) + '</h1><p class="text-muted" style="font-size:20px">' + esc(t.teamIntro) + '</p></div>' +
      '<div class="team-cards">' + cards + '</div>' + repo + '</div></div>';
  }

  /* ----- Privacy ----- */
  function privacy(t) {
    var secs = t.priv.sections.map(function (x) { return '<section class="privacy-section"><h2>' + esc(x.h) + '</h2><p>' + esc(x.p) + '</p></section>'; }).join('');
    return '<div class="page-section"><div class="privacy-inner">' +
      '<button data-act="home" class="lk back-btn">&larr; ' + esc(t.back) + '</button>' +
      '<div class="privacy-header"><h1>' + esc(t.priv.title) + '</h1><p class="text-muted" style="font-size:15px">' + esc(t.priv.updated) + '</p></div>' +
      '<p style="font-size:19px">' + esc(t.priv.intro) + '</p><div class="privacy-sections">' + secs + '</div></div></div>';
  }

  /* ----- Footer ----- */
  function footer(t) {
    var gh = CONFIG.REPO_URL ? '<a class="nb" href="' + esc(CONFIG.REPO_URL) + '" target="_blank" rel="noopener noreferrer" style="text-decoration:none">GitHub</a>' : '';
    return '<footer class="site-footer"><div class="footer-inner">' +
      '<div class="footer-brand"><span class="footer-brand-name">' + wordmark() + '</span><p class="text-muted" style="font-size:15px;max-width:34em">' + esc(t.footNote) + '</p><p class="text-muted" style="font-size:15px;max-width:34em">' + esc(t.a11y) + '</p></div>' +
      '<div class="footer-links"><button class="nb" data-act="home">' + esc(t.navHome) + '</button><button class="nb" data-act="go" data-id="team">' + esc(t.navTeam) + '</button><button class="nb" data-act="go" data-id="privacy">' + esc(t.privLink) + '</button>' + gh + '</div></div>' +
      '<div class="footer-bottom"><span>&copy; 2026 Mon Konpè</span><span>' + esc(t.madeIn) + '</span></div></footer>';
  }

  /* ----- Render ----- */
  function render() {
    var t = T(), y = window.scrollY, active = document.activeElement, key = null;
    if (active && active.getAttribute && active.getAttribute('data-act')) key = active.getAttribute('data-act') + '|' + (active.getAttribute('data-id') || '');
    applyTheme();
    var main;
    if (state.view === 'team') main = team(t);
    else if (state.view === 'privacy') main = privacy(t);
    else main = hero(t) + problem(t) + how(t) + features(t) + jury(t) + security(t) + install(t) + faq(t);
    document.title = 'Mon Konpè · ' + ({ ht: 'Asistan vokal an kreyòl', fr: 'Assistant vocal en créole', en: 'Voice assistant in Creole' })[state.lang];
    document.getElementById('app').innerHTML =
      '<div class="app-shell">' +
      '<a class="skip" href="#" data-act="skip">' + esc(t.skip) + '</a>' + header(t) + '<main id="main" tabindex="-1">' + main + '</main>' + footer(t) + '</div>';
    window.scrollTo(0, y);
    if (key) {
      var parts = key.split('|'), sel = '[data-act="' + parts[0] + '"]' + (parts[1] ? '[data-id="' + parts[1] + '"]' : '');
      var el = document.querySelector('header ' + sel) || document.querySelector(sel);
      if (el) el.focus({ preventScroll: true });
    }
  }

  /* ----- Routing ----- */
  function route() {
    var h = decodeURIComponent(location.hash.slice(1));
    var wasView = state.view;
    if (h === 'team' || h === 'privacy') {
      state.view = h;
      render();
      window.scrollTo(0, 0);
    } else {
      state.view = 'home';
      if (wasView !== 'home') { render(); window.scrollTo(0, 0); }
      if (h) setTimeout(function () { var e = document.getElementById(h); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 40);
    }
  }

  function nav(id) {
    var target = id ? '#' + id : '';
    if (!id) { history.pushState(null, '', location.pathname + location.search); route(); window.scrollTo(0, 0); }
    else if (location.hash === target) route();
    else location.hash = id;
  }

  /* ----- Events ----- */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-act]') : null;
    if (!el) return;
    var act = el.getAttribute('data-act'), id = el.getAttribute('data-id');
    if (act === 'skip') { ev.preventDefault(); var m = document.getElementById('main'); if (m) { m.focus(); m.scrollIntoView(); } return; }
    if (act === 'lang') { state.lang = id; store('lang', id); render(); }
    else if (act === 'hc') { state.hc = !state.hc; store('hc', state.hc ? '1' : '0'); render(); }
    else if (act === 'big') { state.big = !state.big; store('big', state.big ? '1' : '0'); render(); }
    else if (act === 'home') nav('');
    else if (act === 'go') nav(id);
  });

  window.addEventListener('hashchange', route);
  if (mq && mq.addEventListener) mq.addEventListener('change', function () { render(); });

  /* ----- Init ----- */
  var h0 = decodeURIComponent(location.hash.slice(1));
  if (h0 === 'team' || h0 === 'privacy') state.view = h0;
  render();
  if (state.view === 'home' && h0) setTimeout(function () { var e = document.getElementById(h0); if (e) e.scrollIntoView(); }, 60);
})();
