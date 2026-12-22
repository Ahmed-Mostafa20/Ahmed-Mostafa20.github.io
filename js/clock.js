/* Alexandria clock + time-of-day greeting, both in Africa/Cairo time (Alexandria's zone).
   Switch off in js/features.js or with ?off=clock. */
(function () {
  var F = window.SITE_FEATURES || {};
  var TZ = 'Africa/Cairo';
  var CITY = 'Alexandria';
  var fmt;
  try {
    fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: TZ, hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    });
  } catch (e) {
    fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  }

  function now() {
    var d = new Date();
    var p = fmt.formatToParts(d);
    var out = { h: 0, m: 0 };
    for (var i = 0; i < p.length; i++) {
      if (p[i].type === 'hour') out.h = parseInt(p[i].value, 10) % 24;
      if (p[i].type === 'minute') out.m = parseInt(p[i].value, 10);
    }
    return out;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function hm() { var t = now(); return pad(t.h) + ':' + pad(t.m); }
  function greeting() {
    var h = now().h;
    if (h >= 5 && h < 12) return 'good morning';
    if (h >= 12 && h < 17) return 'good afternoon';
    if (h >= 17 && h < 22) return 'good evening';
    if (h === 23 || h < 3) return 'late night';
    return 'still awake';
  }
  window.alexandria = { city: CITY, hm: hm, greeting: greeting };

  if (F.clock === false) return;

  var el = document.getElementById('clock-time');
  var host = document.getElementById('clock');
  if (!el) return;

  function tick() {
    var t = now();
    el.textContent = pad(t.h) + ':' + pad(t.m);
    el.setAttribute('datetime', 'T' + pad(t.h) + ':' + pad(t.m));
    if (host) host.setAttribute('title', CITY + ' · ' + pad(t.h) + ':' + pad(t.m) + ' (' + TZ + ')');
    /* wake up just after the next minute boundary */
    var wait = (60 - new Date().getSeconds()) * 1000 + 120;
    setTimeout(tick, Math.max(1000, wait));
  }
  tick();
})();
