(function () {
  // Mobile menu
  var btn = document.getElementById('menuBtn');
  var nav = document.getElementById('siteNav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });
  }

  // Header shadow once scrolled
  var header = document.getElementById('siteHeader');
  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Preselect service on the contact form from ?service=
  var select = document.getElementById('service');
  if (select) {
    var m = /[?&]service=([a-z]+)/.exec(location.search);
    if (m) select.value = m[1];
  }

  // Home page claim journey animation
  var items = [].slice.call(document.querySelectorAll('#steps li'));
  if (items.length) {
    var show = function (n) {
      items.forEach(function (li, i) {
        var done = i < n;
        li.classList.toggle('done', done);
        li.querySelector('.state').textContent = done ? 'Done' : (i === n ? 'In progress' : 'Pending');
      });
    };
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { show(items.length); return; }
    var n = 0;
    show(0);
    setInterval(function () { n = n >= items.length + 1 ? 0 : n + 1; show(Math.min(n, items.length)); }, 1300);
  }
})();
