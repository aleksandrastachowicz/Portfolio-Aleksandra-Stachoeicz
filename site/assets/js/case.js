// Case study interactions: collage hero, throwable cards, flow map drawn on scroll, before/after, counters, tilt.
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var ease = function (t) { return 1 - Math.pow(1 - t, 3); };

  // 1. Hero: screens fly in and assemble, then scatter again as you scroll away.
  var hero = document.querySelector('[data-scatter]');
  if (hero && !reduce) {
    var t0 = performance.now(), loadK = 1;
    var update = function () {
      var r = hero.getBoundingClientRect();
      var scrollK = clamp(-r.top / (r.height * 0.9), 0, 1) * 0.9;
      hero.style.setProperty('--k', Math.max(loadK, scrollK).toFixed(3));
    };
    (function intro(now) {
      loadK = 1 - ease(clamp((now - t0) / 1300, 0, 1));
      update();
      if (loadK > 0) requestAnimationFrame(intro);
    })(t0);
    addEventListener('scroll', function () { requestAnimationFrame(update); }, { passive: true });
  } else if (hero) hero.style.setProperty('--k', 0);

  // 3. Flow map: a line connects the screens and draws itself as you scroll.
  document.querySelectorAll('[data-flowmap]').forEach(function (map) {
    var svg = map.querySelector('svg'), rows = map.querySelectorAll('.cs-flow-row');
    var paths = [];
    var build = function () {
      svg.innerHTML = ''; paths = [];
      var m = map.getBoundingClientRect();
      rows.forEach(function (row) {
        var nodes = row.querySelectorAll('.cs-node-phone');
        var pts = [].map.call(nodes, function (n) { var r = n.getBoundingClientRect(); return [r.left + r.width / 2 - m.left, r.top - m.top - 10]; });
        var d = 'M' + pts[0][0] + ' ' + pts[0][1];
        for (var i = 1; i < pts.length; i++) {
          var a = pts[i - 1], b = pts[i], mx = (a[0] + b[0]) / 2;
          d += ' C' + a[0] + ' ' + (a[1] - 70) + ' ' + b[0] + ' ' + (b[1] - 70) + ' ' + b[0] + ' ' + b[1];
        }
        var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        p.setAttribute('d', d); svg.appendChild(p);
        var len = p.getTotalLength();
        p.style.strokeDasharray = len; p.style.strokeDashoffset = reduce ? 0 : len;
        paths.push({ p: p, len: len, row: row, nodes: row.querySelectorAll('.cs-node') });
      });
      draw();
    };
    var draw = function () {
      var vh = innerHeight;
      paths.forEach(function (o) {
        var r = o.row.getBoundingClientRect();
        var t = reduce ? 1 : clamp((vh * 0.85 - r.top) / (r.height + vh * 0.25), 0, 1);
        o.p.style.strokeDashoffset = (o.len * (1 - t)).toFixed(1);
        o.nodes.forEach(function (n, i) { n.classList.toggle('on', t >= i / (o.nodes.length - 1) * 0.92 || reduce); });
      });
    };
    addEventListener('load', build); addEventListener('resize', build);
    addEventListener('scroll', function () { requestAnimationFrame(draw); }, { passive: true });
    build();
  });

  // Timeline fills as you scroll
  document.querySelectorAll('[data-timeline]').forEach(function (tl) {
    var items = tl.querySelectorAll('li');
    var draw = function () {
      var r = tl.getBoundingClientRect();
      var t = reduce ? 1 : clamp((innerHeight * 0.8 - r.top) / (innerHeight * 0.5), 0, 1);
      tl.style.setProperty('--tl', (t * 100).toFixed(1) + '%');
      items.forEach(function (li, i) { li.classList.toggle('on', t >= i / items.length); });
    };
    addEventListener('scroll', function () { requestAnimationFrame(draw); }, { passive: true }); draw();
  });

  // 4. Before / after slider
  document.querySelectorAll('[data-ba]').forEach(function (ba) {
    var input = ba.querySelector('input');
    input.addEventListener('input', function () { ba.style.setProperty('--pos', input.value + '%'); });
  });

  // 5. Reveal on scroll + counters
  var count = function (el) {
    var raw = el.dataset.count, comma = raw.indexOf(',') > -1, num = parseFloat(raw.replace(',', '.'));
    if (isNaN(num) || /\//.test(raw) || reduce) return;
    var dec = (raw.split(/[.,]/)[1] || '').length, t0 = performance.now();
    (function step(now) {
      var v = num * ease(clamp((now - t0) / 1200, 0, 1));
      var s = v.toFixed(dec); el.textContent = comma ? s.replace('.', ',') : s;
      if (v < num) requestAnimationFrame(step);
    })(t0);
  };
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('on');
      e.target.querySelectorAll('[data-count]').forEach(count);
      io.unobserve(e.target);
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('[data-reveal]').forEach(function (el) { io.observe(el); });

  // Long project names shrink to fit
  var fit = function () {
    document.querySelectorAll('[data-fit]').forEach(function (w) {
      w.style.fontSize = '';
      var room = w.parentElement.clientWidth * 0.97, need = w.scrollWidth;
      if (need > room) w.style.fontSize = (parseFloat(getComputedStyle(w).fontSize) * room / need) + 'px';
    });
  };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(fit); addEventListener('resize', fit);

  // 6. Decision screens tilt toward the pointer
  if (!reduce) document.querySelectorAll('.cs-decisions li').forEach(function (li) {
    var ph = li.querySelector('[data-tilt]');
    li.addEventListener('pointermove', function (e) {
      var r = li.getBoundingClientRect();
      ph.style.setProperty('--ry', (((e.clientX - r.left) / r.width - 0.5) * 24).toFixed(1) + 'deg');
      ph.style.setProperty('--rx', (-((e.clientY - r.top) / r.height - 0.5) * 16).toFixed(1) + 'deg');
    });
    li.addEventListener('pointerleave', function () { ph.style.removeProperty('--ry'); ph.style.removeProperty('--rx'); });
  });
})();
