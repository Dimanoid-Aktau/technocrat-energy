(function () {
  var N = 8;

  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
  function remap(v, a, b, c, d) { return c + (d - c) * clamp((v - a) / (b - a), 0, 1); }

  function init(hero) {
    var mob   = innerWidth <= 860;
    var src   = (mob && hero.dataset.coverM) || hero.dataset.cover;
    var inner = hero.querySelector('.slat-inner');
    var img   = inner.querySelector('.slat-reveal-img');
    if (mob && hero.dataset.revealM) img.src = hero.dataset.revealM;
    var shade = inner.querySelector('.slat-shade');
    var tA    = inner.querySelector('.slat-title-a');
    var tB    = inner.querySelector('.slat-title-b');

    // Static hero (detail pages at 100svh): show reveal image without strips
    if (hero.offsetHeight <= innerHeight + 2) {
      if (shade) shade.style.opacity = '0.2';
      if (tA) tA.style.cssText = 'opacity:0';
      if (tB) tB.style.cssText = 'opacity:1;transform:translateY(0)';
      return;
    }

    var box = document.createElement('div');
    box.className = 'slat-strips';
    box.setAttribute('aria-hidden', 'true');

    for (var i = 0; i < N; i++) {
      var strip = document.createElement('div');
      strip.className = 'slat-strip';
      strip.style.width = (100 / N) + '%';

      var bg = document.createElement('div');
      bg.className = 'slat-bg';
      bg.style.backgroundImage = 'url(' + src + ')';
      bg.style.width  = N * 100 + '%';
      bg.style.left   = -i * 100 + '%';

      strip.appendChild(bg);
      box.appendChild(strip);
    }

    inner.insertBefore(box, shade);

    var mid  = (N - 1) / 2;
    var els  = box.children;
    var was  = false;

    tA.style.cssText = 'opacity:1;transform:translateY(0)';
    tB.style.cssText = 'opacity:0;transform:translateY(30px)';

    function tick() {
      var top   = hero.getBoundingClientRect().top;
      var total = hero.offsetHeight - innerHeight;
      if (total <= 0) return;
      var p = clamp(-top / total, 0, 1);

      for (var i = 0; i < N; i++) {
        var order = Math.abs(i - mid) / Math.max(mid, 1);
        var a = 0.12 + order * 0.16;
        var b = a + 0.42;
        var dir = i % 2 === 0 ? -1 : 1;
        var y  = remap(p, a, b, 0, dir * 104);
        var sx = remap(p, a, b, 1, 0.82);
        els[i].style.transform = 'translateY(' + y + '%) scaleX(' + sx + ')';
      }

      img.style.transform = 'scale(' + remap(p, 0.1, 0.85, 1.18, 1) + ')';
      shade.style.opacity = remap(p, 0, 0.5, 0.45, 0.2);

      var now = p > 0.42;
      if (now !== was) {
        was = now;
        tA.style.cssText = now
          ? 'opacity:0;transform:translateY(-30px)'
          : 'opacity:1;transform:translateY(0)';
        tB.style.cssText = now
          ? 'opacity:1;transform:translateY(0)'
          : 'opacity:0;transform:translateY(30px)';
      }
    }

    addEventListener('scroll', tick, { passive: true });
    tick();
  }

  if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
    document.querySelectorAll('.slat-hero').forEach(function (h) {
      h.style.height = '100svh';
      var a = h.querySelector('.slat-title-a');
      var b = h.querySelector('.slat-title-b');
      if (a) a.style.display = 'none';
      if (b) { b.style.opacity = '1'; b.style.transform = 'none'; }
    });
  } else {
    document.querySelectorAll('.slat-hero').forEach(init);
  }
})();
