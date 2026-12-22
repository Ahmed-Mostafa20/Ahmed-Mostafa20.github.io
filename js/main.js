(function () {
  var root = document.documentElement;
  var params = new URLSearchParams(location.search);
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var still = reduce || params.has('static');
  if (still) root.classList.add('static');

  /* scroll reveals */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !still) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* nav: highlight the section in view */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window && targets.length) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach(function (t) { seen.observe(t); });
  }

  /* hero: type the first command */
  var typed = document.getElementById('typed');
  if (typed && !still) {
    var full = typed.getAttribute('data-text') || typed.textContent;
    typed.textContent = '';
    var i = 0;
    setTimeout(function tick() {
      if (i < full.length) { typed.textContent = full.slice(0, ++i); setTimeout(tick, 80 + Math.random() * 60); }
    }, 420);
  }

  /* footer year */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
