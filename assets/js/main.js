(function () {
  'use strict';
  var root = document.documentElement;

  /* ---------- Language ---------- */
  // Other pages set window.PAGE_META to keep their own title and description.
  var META = window.PAGE_META || {
    en: {
      title: 'Semahattin Can Doruk — Software Developer',
      desc: 'Semahattin Can Doruk — Software Developer building mobile, web and industrial software: Flutter, ASP.NET Core, Next.js, C# / WPF and ESP32. Projects, experience and CV.'
    },
    tr: {
      title: 'Semahattin Can Doruk — Yazılım Geliştirici',
      desc: 'Semahattin Can Doruk — mobil, web ve endüstriyel yazılım geliştiren Yazılım Geliştirici: Flutter, ASP.NET Core, Next.js, C# / WPF ve ESP32. Projeler, deneyim ve CV.'
    }
  };
  var ATTRS = ['placeholder', 'alt', 'aria-label'];

  function lang() { return root.lang === 'tr' ? 'tr' : 'en'; }

  function applyLanguage(next) {
    root.lang = next === 'tr' ? 'tr' : 'en';
    var l = lang();
    try { localStorage.setItem('scd-lang', l); } catch (e) {}
    ATTRS.forEach(function (a) {
      document.querySelectorAll('[data-' + l + '-' + a + ']').forEach(function (el) {
        el.setAttribute(a, el.getAttribute('data-' + l + '-' + a));
      });
    });
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-set-lang') === l ? 'true' : 'false');
    });
    // The CV in the visitor's language comes first.
    document.querySelectorAll('.cv-grid').forEach(function (g) {
      var c = g.querySelector('[data-cv="' + l + '"]');
      if (c && c !== g.firstElementChild) g.insertBefore(c, g.firstElementChild);
    });
    document.title = META[l].title;
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute('content', META[l].desc);
    updateFilterStatus();
  }
  document.querySelectorAll('[data-set-lang]').forEach(function (b) {
    b.addEventListener('click', function () { applyLanguage(b.getAttribute('data-set-lang')); });
  });

  /* ---------- Theme ---------- */
  function syncThemeIcon() {
    document.querySelectorAll('#theme-icon, [data-theme-icon]').forEach(function (i) {
      i.setAttribute('href', root.classList.contains('dark') ? '#i-sun' : '#i-moon');
    });
  }
  document.querySelectorAll('#theme-toggle, [data-theme-toggle]').forEach(function (b) {
    b.addEventListener('click', function () {
      var dark = !root.classList.contains('dark');
      root.classList.toggle('dark', dark);
      try { localStorage.setItem('scd-theme', dark ? 'dark' : 'light'); } catch (e) {}
      syncThemeIcon();
    });
  });
  syncThemeIcon();

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.getElementById('menu-toggle');
  var menu = document.getElementById('mobile-menu');
  var menuIcon = document.getElementById('menu-icon');
  function setMenu(open) {
    if (!menu) return;
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (menuIcon) menuIcon.setAttribute('href', open ? '#i-close' : '#i-menu');
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(menu.hidden); });
  document.querySelectorAll('[data-close-menu]').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu && !menu.hidden) { setMenu(false); menuBtn.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (menu && !menu.hidden && !menu.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
  });
  window.addEventListener('resize', function () { if (window.innerWidth >= 960) setMenu(false); });

  /* ---------- Project filter ---------- */
  var filterBtns = document.querySelectorAll('[data-filter]');
  var cards = document.querySelectorAll('.projects .project, .secondary-list [data-cat]');
  var secondary = document.querySelector('.secondary');
  var grid = document.querySelector('.projects');
  var filterStatus = document.getElementById('filter-status');
  var currentFilter = 'all';
  function updateFilterStatus() {
    if (!filterStatus) return;
    var n = 0;
    cards.forEach(function (c) { if (!c.hidden) n++; });
    filterStatus.textContent = lang() === 'tr' ? n + ' proje gösteriliyor' : 'Showing ' + n + ' projects';
  }
  function applyFilter(f) {
    currentFilter = f;
    if (grid) grid.setAttribute('data-show', f);
    cards.forEach(function (c) {
      var cats = (c.getAttribute('data-cat') || '').split(/\s+/);
      c.hidden = !(f === 'all' || cats.indexOf(f) !== -1);
    });
    if (secondary) secondary.hidden = !secondary.querySelector('[data-cat]:not([hidden])');
    filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-filter') === f ? 'true' : 'false'); });
    updateFilterStatus();
  }
  filterBtns.forEach(function (b) {
    b.addEventListener('click', function () { applyFilter(b.getAttribute('data-filter')); });
  });

  // Phones: role and technologies open on demand, so the project list stays short.
  document.querySelectorAll('[data-more]').forEach(function (b) {
    b.addEventListener('click', function () {
      b.setAttribute('aria-expanded', b.closest('.project').classList.toggle('open') ? 'true' : 'false');
    });
  });

  /* ---------- CV dialog ---------- */
  // Pages without the CV section have the cards in the dialog itself.
  var dialog = document.getElementById('cv-dialog');
  var source = document.getElementById('cv-cards');
  var target = dialog && dialog.querySelector('[data-cv-block]');
  if (dialog && typeof dialog.showModal === 'function') {
    if (source && target) target.innerHTML = source.innerHTML;
    var opener = null;
    document.querySelectorAll('[data-open-cv]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        opener = a;
        setMenu(false);
        dialog.showModal();
      });
    });
    function closeDialog() { if (dialog.open) dialog.close(); }
    dialog.querySelectorAll('[data-close-cv]').forEach(function (b) { b.addEventListener('click', closeDialog); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) closeDialog(); });
    dialog.addEventListener('close', function () {
      if (opener && document.contains(opener) && opener.offsetParent !== null) opener.focus();
    });
  }

  /* ---------- Contact form (FormSubmit) ---------- */
  var MSG = {
    en: { sending: 'Sending…', ok: 'Thanks, your message has been sent.', invalid: 'Please check the marked fields. Every field is required and the email address must be valid.',
          local: 'The form only works on the live site. Please email me directly.', err: 'Could not send. Please email me directly.',
          slow: 'Still sending. The form service is responding slowly, this can take up to two minutes. Please keep this page open.',
          timeout: 'No confirmation arrived, so your message may or may not have been delivered. If it is important, please email me directly.' },
    tr: { sending: 'Gönderiliyor…', ok: 'Teşekkürler, mesajınız gönderildi.', invalid: 'Lütfen işaretli alanları kontrol edin. Tüm alanlar zorunludur ve e-posta adresi geçerli olmalıdır.',
          local: 'Form yalnızca canlı sitede çalışır. Lütfen doğrudan e-posta gönderin.', err: 'Gönderilemedi. Lütfen doğrudan e-posta gönderin.',
          slow: 'Hâlâ gönderiliyor. Form hizmeti yavaş yanıt veriyor, bu iki dakikayı bulabilir. Lütfen sayfayı kapatmayın.',
          timeout: 'Onay alınamadı; mesajınız ulaşmış da olabilir, ulaşmamış da. Önemliyse lütfen doğrudan e-posta gönderin.' }
  };
  // FormSubmit can take over a minute to answer. Aborting early would report a
  // failure for a message that may still be delivered, so tell the visitor first.
  var SLOW_MS = 10000, TIMEOUT_MS = 120000;
  var form = document.getElementById('contact-form');
  function markField(el) {
    if (el.validity.valid) el.removeAttribute('aria-invalid'); else el.setAttribute('aria-invalid', 'true');
  }
  if (form) form.addEventListener('input', function (e) { if (e.target.hasAttribute('aria-invalid')) markField(e.target); });
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var status = document.getElementById('form-status');
    var btn = document.getElementById('form-submit');
    var m = MSG[lang()];
    form.querySelectorAll('[required]').forEach(markField);
    if (!form.checkValidity()) {
      status.className = 'form-status err'; status.textContent = m.invalid;
      var bad = form.querySelector(':invalid'); if (bad) bad.focus();
      return;
    }
    var v = function (id) { return document.getElementById(id).value.trim(); };
    var data = {
      name: v('f-name'), email: v('f-email'), subject: v('f-subject'), message: v('f-message'),
      _subject: 'Portfolio: ' + v('f-subject'), _replyto: v('f-email'), _template: 'table'
    };
    if (v('f-honey')) data._honey = v('f-honey');
    btn.disabled = true; status.className = 'form-status'; status.textContent = m.sending;
    var ctrl = window.AbortController ? new AbortController() : null;
    var timedOut = false;
    var slowTimer = setTimeout(function () { status.textContent = m.slow; }, SLOW_MS);
    var stopTimer = setTimeout(function () { timedOut = true; if (ctrl) ctrl.abort(); }, TIMEOUT_MS);
    fetch('https://formsubmit.co/ajax/semahattincandoruk@gmail.com', {
      method: 'POST',
      // Form-encoded on purpose: a JSON body would make the browser send a CORS
      // preflight first, and the slow service would then answer twice.
      headers: { Accept: 'application/json' },
      body: new URLSearchParams(data),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      return res.json().catch(function (e) { if (timedOut) throw e; return {}; }).then(function (data) {
        var ok = res.ok && (data.success === true || data.success === 'true');
        if (!ok) throw new Error(/web server|HTML files/i.test(String(data.message || '')) ? 'LOCAL' : 'FAILED');
      });
    }).then(function () {
      status.className = 'form-status ok'; status.textContent = m.ok; form.reset();
    }).catch(function (err) {
      status.className = 'form-status err';
      status.textContent = err && err.message === 'LOCAL' ? m.local : timedOut ? m.timeout : m.err;
    }).then(function () { clearTimeout(slowTimer); clearTimeout(stopTimer); btn.disabled = false; });
  });

  applyLanguage(lang());
  applyFilter(currentFilter);
})();
