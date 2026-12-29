// Blog posts: reading progress, current section, copy link, enlarged images.
// Everything here is an extra; the post reads and its images open without it.
(function () {
  'use strict';
  var post = document.querySelector('[data-post]');
  if (!post) return;

  /* ---------- Progress and current section ---------- */
  var bar = document.querySelector('.progress span');
  var text = post.querySelector('.prose');
  var links = [].slice.call(document.querySelectorAll('[data-toc] a'));
  var heads = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  var current = -1, waiting = false;
  function update() {
    waiting = false;
    var box = text.getBoundingClientRect();
    var top = box.top + window.scrollY;
    // 0 at the top of the page, 1 when the last line of the text is on screen.
    var done = Math.max(0, Math.min(1, window.scrollY / Math.max(1, top + box.height - window.innerHeight)));
    if (bar) bar.style.transform = 'scaleX(' + done + ')';
    var now = -1;
    heads.forEach(function (h, i) { if (h.getBoundingClientRect().top < 140) now = i; });
    if (now === current) return;
    if (links[current]) links[current].removeAttribute('aria-current');
    if (links[now]) links[now].setAttribute('aria-current', 'true');
    current = now;
  }
  function queue() { if (!waiting) { waiting = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  update();

  // On phones the list closes after a choice, so the section is what the reader sees.
  var small = document.querySelector('.toc-small');
  if (small) small.addEventListener('click', function (e) { if (e.target.closest('a')) small.open = false; });

  /* ---------- Copy link ---------- */
  var status = document.querySelector('[data-copy-status]');
  function copy(value) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(value);
    return new Promise(function (resolve, reject) {
      var t = document.createElement('textarea');
      t.value = value; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      var ok = document.execCommand('copy');
      t.remove();
      if (ok) resolve(); else reject();
    });
  }
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    var label = b.querySelector('span'), before = label.textContent, timer;
    b.hidden = false;
    b.addEventListener('click', function () {
      function say(message) {
        label.textContent = message; status.textContent = message;
        clearTimeout(timer);
        timer = setTimeout(function () { label.textContent = before; status.textContent = ''; }, 2500);
      }
      copy(b.getAttribute('data-copy')).then(function () { say(b.getAttribute('data-ok')); }, function () { say(b.getAttribute('data-err')); });
    });
  });

  /* ---------- Enlarged images ---------- */
  var box = document.getElementById('lightbox');
  if (!box || typeof box.showModal !== 'function') return;
  var img = box.querySelector('img'), caption = box.querySelector('p'), stage = box.querySelector('.stage'), opener;
  document.querySelectorAll('[data-zoom]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      var phone = a.getAttribute('data-small');
      opener = a;
      box.classList.remove('big');
      img.src = phone && window.matchMedia('(max-width: 599px)').matches ? phone : a.href;
      img.alt = a.querySelector('img').alt;
      caption.textContent = a.parentNode.querySelector('figcaption').textContent;
      box.showModal();
    });
  });
  // A click on the image switches between the whole picture and its real size, around the clicked point.
  box.querySelector('[data-scale]').addEventListener('click', function (e) {
    var r = img.getBoundingClientRect();
    var x = e.detail ? (e.clientX - r.left) / r.width : .5, y = e.detail ? (e.clientY - r.top) / r.height : 0;
    if (box.classList.toggle('big')) {
      stage.scrollLeft = img.offsetWidth * x - stage.clientWidth / 2;
      stage.scrollTop = img.offsetHeight * y - stage.clientHeight / 2;
    }
  });
  box.querySelector('[data-close]').addEventListener('click', function () { box.close(); });
  stage.addEventListener('click', function (e) { if (e.target === stage) box.close(); });
  box.addEventListener('close', function () { img.removeAttribute('src'); if (opener) opener.focus({ preventScroll: true }); });
})();
