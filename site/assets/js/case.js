// Case study: clickable prototype narrated by a świrek.
(function () {
  var proto = document.querySelector('[data-proto]');
  if (!proto) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var phone = proto.querySelector('.proto-phone');
  var screen = proto.querySelector('.proto-screen');
  var bubble = proto.querySelector('.bubble');
  var guide = proto.querySelector('.peek-static');
  var tap = proto.querySelector('.tap');
  var flows = [].map.call(proto.querySelectorAll('.flow'), function (f) {
    return { el: f, steps: JSON.parse(f.querySelector('.flow-data').textContent), buttons: f.querySelectorAll('.flow-step') };
  });
  flows.forEach(function (f) { f.steps.forEach(function (s) { var i = new Image(); i.src = s.src; }); });
  var fi = 0, si = 0;

  fetch('/assets/swirki/' + guide.dataset.swirl + '.svg').then(function (r) { return r.text(); }).then(function (svg) { guide.innerHTML = svg; });

  function show(nf, ns) {
    var changedFlow = nf !== fi;
    fi = nf; si = ns;
    var f = flows[fi], s = f.steps[si];
    flows.forEach(function (x, i) { x.el.hidden = i !== fi; });
    proto.querySelectorAll('[data-tab]').forEach(function (t, i) { t.setAttribute('aria-selected', i === fi); });
    f.buttons.forEach(function (b, i) { b.setAttribute('aria-pressed', i === si); });
    if (reduce) { screen.src = s.src; } else {
      screen.classList.add('out');
      setTimeout(function () {
        screen.src = s.src; screen.classList.remove('out'); screen.classList.add('in');
        requestAnimationFrame(function () { requestAnimationFrame(function () { screen.classList.remove('in'); }); });
      }, changedFlow ? 0 : 180);
    }
    screen.alt = s.title;
    bubble.textContent = s.note;
    if (!reduce) {
      bubble.classList.remove('pop'); guide.classList.remove('talk'); void bubble.offsetWidth;
      bubble.classList.add('pop'); guide.classList.add('talk');
    }
  }
  phone.addEventListener('click', function (e) {
    var r = phone.getBoundingClientRect();
    tap.style.setProperty('--tx', (e.clientX - r.left) + 'px');
    tap.style.setProperty('--ty', (e.clientY - r.top) + 'px');
    tap.classList.remove('go'); void tap.offsetWidth; tap.classList.add('go');
    var f = flows[fi];
    if (si < f.steps.length - 1) show(fi, si + 1);
    else if (fi < flows.length - 1) show(fi + 1, 0);
    else show(0, 0);
  });
  flows.forEach(function (f, i) { f.buttons.forEach(function (b, j) { b.addEventListener('click', function () { show(i, j); }); }); });
  proto.querySelectorAll('[data-tab]').forEach(function (t, i) { t.addEventListener('click', function () { show(i, 0); }); });
  proto.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { phone.click(); }
    if (e.key === 'ArrowLeft' && si > 0) show(fi, si - 1);
  });
  // the świrek watches the pointer
  if (!reduce) addEventListener('pointermove', function (e) {
    var r = guide.getBoundingClientRect();
    var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.35);
    var d = Math.hypot(dx, dy) || 1;
    guide.style.setProperty('--ex', (dx / d * 5).toFixed(1) + 'px');
    guide.style.setProperty('--ey', (dy / d * 5).toFixed(1) + 'px');
  }, { passive: true });
})();
