/* Short boot sequence. Runs once per page load, finishes in about 1.4s,
   and disappears the moment anyone taps, clicks or presses a key.
   Skipped entirely under prefers-reduced-motion or ?static=1. */
(function () {
  var params = new URLSearchParams(location.search);
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var el = document.getElementById('boot');
  if (!el) return;

  function kill() {
    if (!el || el.dataset.done) return;
    el.dataset.done = '1';
    el.classList.add('fade');
    setTimeout(function () { el.remove(); }, 380);
  }

  if (reduce || params.has('static')) { el.remove(); return; }

  /* time-of-day greeting, in Alexandria time. Off with the clock feature. */
  var greet = '';
  if (window.alexandria && (!window.SITE_FEATURES || window.SITE_FEATURES.clock !== false)) {
    greet = window.alexandria.greeting() + ' - ' + window.alexandria.hm() + ' in ' + window.alexandria.city;
  }
  var lines = [
    ['ahmed@portfolio:~$ ', './boot'],
    greet ? ['[ ok ] ', greet] : null,
    ['[ ok ] ', 'loading profile'],
    ['[ ok ] ', 'mounting selected work'],
    ['[ ok ] ', 'ready - welcome']
  ];
  var pre = el.querySelector('pre');
  var i = 0, t = 0;

  lines = lines.filter(Boolean);

  function next() {
    if (!el || el.dataset.done) return;
    if (i >= lines.length) { setTimeout(kill, 260); return; }
    var line = document.createElement('div');
    var tag = document.createElement('span');
    tag.className = lines[i][0].indexOf('ok') > -1 ? 'ok' : 'p';
    tag.textContent = lines[i][0];
    line.appendChild(tag);
    line.appendChild(document.createTextNode(lines[i][1]));
    pre.appendChild(line);
    i++;
    setTimeout(next, 240);
  }
  next();

  window.addEventListener('keydown', kill, { once: true });
  window.addEventListener('pointerdown', kill, { once: true });
  window.addEventListener('touchstart', kill, { once: true, passive: true });
  window.addEventListener('wheel', kill, { once: true, passive: true });
})();
