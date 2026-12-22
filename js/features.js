/* Feature switches - the single place to turn any of the three visual pieces on or off.
   Edit the three flags below, or override per page load with a query string:
     ?off=arch            architecture diagram
     ?off=portrait        ascii portrait
     ?off=clock           alexandria clock + time-of-day greeting
   Several at once: ?off=arch,portrait  ·  turn everything back on: ?off=none
   Loaded in <head> (not deferred) so a switched-off block never paints. */
(function () {
  var F = {
    arch: true,      /* scroll-drawn architecture diagram, in the stack section */
    portrait: true,  /* ascii portrait, in the background section */
    clock: true      /* footer alexandria clock + boot greeting */
  };
  window.SITE_FEATURES = F;

  var off = (new URLSearchParams(location.search).get('off') || '').toLowerCase();
  if (off && off !== 'none') {
    off.split(/[,\s]+/).forEach(function (k) { if (k in F) F[k] = false; });
  }
  var root = document.documentElement;
  Object.keys(F).forEach(function (k) { root.classList.toggle('off-' + k, !F[k]); });
})();
