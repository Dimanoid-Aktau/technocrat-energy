(function () {
  document.querySelectorAll('.slat-hero').forEach(function (hero) {
    var inner = hero.querySelector('.slat-inner');
    if (!inner) return;
    var shade = inner.querySelector('.slat-shade');
    var tA    = inner.querySelector('.slat-title-a');
    var tB    = inner.querySelector('.slat-title-b');
    if (shade) shade.style.opacity = '0.2';
    if (tA) tA.style.cssText = 'opacity:0';
    if (tB) tB.style.cssText = 'opacity:1;transform:translateY(0)';
  });
})();
