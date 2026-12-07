// Graphics stage: inline the drawings (so CSS can fill them), eyes follow the pointer, click = jump.
(function () {
  var stage = document.querySelector('[data-swirl-stage]');
  if (!stage) return;
  var chars = stage.querySelectorAll('[data-swirl]');
  chars.forEach(function (el) {
    fetch('/assets/swirki/' + el.dataset.swirl + '.svg').then(function (r) { return r.text(); }).then(function (t) { el.innerHTML = t; });
    el.addEventListener('click', function () { el.classList.remove('jump'); void el.offsetWidth; el.classList.add('jump'); });
  });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  addEventListener('pointermove', function (e) {
    var r = stage.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    chars.forEach(function (el) {
      var b = el.getBoundingClientRect(), dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height * 0.3), d = Math.hypot(dx, dy) || 1;
      el.style.setProperty('--ex', (dx / d * 2.4).toFixed(2) + 'px');
      el.style.setProperty('--ey', (dy / d * 2.4).toFixed(2) + 'px');
      el.style.setProperty('--tilt', Math.max(-8, Math.min(8, dx / 60)).toFixed(1) + 'deg');
    });
  }, { passive: true });
})();
