/* Architecture diagram: the stack draws itself once, when it scrolls into view.
   Switch off in js/features.js or with ?off=arch. */
(function () {
  var fig = document.getElementById('arch');
  if (!fig) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var still = reduce || new URLSearchParams(location.search).has('static');
  var lane = fig.querySelector('.arch-lane');

  /* the signalr lane spans from the middle of the front node to the middle of the api node */
  function placeLane() {
    if (!lane) return;
    var a = fig.querySelector('[data-node="front"]');
    var b = fig.querySelector('[data-node="api"]');
    if (!a || !b) return;
    var host = fig.querySelector('.arch-in').getBoundingClientRect();
    var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
    var top = ra.top + ra.height / 2 - host.top;
    var bottom = rb.top + rb.height / 2 - host.top;
    lane.style.top = Math.round(top) + 'px';
    lane.style.height = Math.round(bottom - top) + 'px';
  }

  function drawn() { fig.classList.add('drawn'); }
  placeLane();
  window.addEventListener('resize', placeLane, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeLane);

  if (still || !('IntersectionObserver' in window)) { drawn(); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      drawn();
      io.disconnect();
    });
  }, { threshold: 0.3 });
  io.observe(fig);
})();
