/* Terminal-grid background: a slow light wave and a scan line passing over
   the dot grid, drawn on a fixed canvas. Cheap: only the lit dots are painted,
   ~30fps, paused when the tab is hidden, and off entirely for reduced motion. */
(function () {
  var params = new URLSearchParams(location.search);
  var still = params.has('static') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var canvas = document.createElement('canvas');
  canvas.id = 'bgfx';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);

  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var STEP = 26;          // matches the CSS dot grid
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W = 0, H = 0, offX = 0, offY = 0;

  function size() {
    W = window.innerWidth;
    H = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size();
  window.addEventListener('resize', size, { passive: true });

  function frame(t) {
    // keep the dots locked to the page grid while scrolling
    offX = 1 - ((window.scrollX || 0) % STEP);
    offY = 1 - ((window.scrollY || 0) % STEP);
    ctx.clearRect(0, 0, W, H);

    var band = ((t * 110) % (H + 320)) - 160;   // scan line travelling down

    // soft light band sweeping down the page, like a terminal refresh
    var g = ctx.createLinearGradient(0, band - 170, 0, band + 170);
    g.addColorStop(0, 'rgba(224,179,65,0)');
    g.addColorStop(0.5, 'rgba(224,179,65,0.09)');
    g.addColorStop(1, 'rgba(224,179,65,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, band - 170, W, 340);

    var i = 0;
    for (var x = offX; x < W; x += STEP) {
      i++;
      var j = 0;
      for (var y = offY; y < H; y += STEP) {
        j++;
        // a little per-dot offset so the light shimmers instead of drawing a ruler line
        var h = (Math.sin(i * 12.9898 + j * 78.233) * 43758.5453) % 1;
        if (h < 0) h += 1;

        var phase = (x * 0.9 + y * 1.7) * 0.011 - t * 0.5 + h * 0.9;
        var v = 0.85 * Math.sin(phase) + 0.45 * Math.sin(phase * 0.45 + t * 0.21 + h * 1.2);

        var d = y - band;
        if (d > -150 && d < 150) v += (1 - Math.abs(d) / 150) * 2.1;

        if (v <= 0.55) continue;
        var a = Math.min((v - 0.55) * 0.42, 0.55);
        ctx.fillStyle = 'rgba(224,179,65,' + a.toFixed(3) + ')';
        ctx.fillRect(x - 1, y - 1, 2, 2);
      }
    }
  }

  if (still) { frame(parseFloat(params.get('t')) || 3.4); return; }

  var last = 0, raf = 0, start = 0;
  function loop(now) {
    raf = requestAnimationFrame(loop);
    if (!start) start = now;
    if (now - last < 33) return;   // ~30fps
    last = now;
    frame((now - start) / 1000);
  }
  raf = requestAnimationFrame(loop);

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
    else if (!raf) { last = 0; raf = requestAnimationFrame(loop); }
  });
})();
