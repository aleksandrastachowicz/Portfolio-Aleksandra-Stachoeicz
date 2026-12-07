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

  // 2. Throw: grab a screen or quote, throw it, it slides and bounces off the edges.
  document.querySelectorAll('[data-throw-area]').forEach(function (area) {
    area.querySelectorAll('[data-throw]').forEach(function (el) {
      var s = { x: 0, y: 0, r: 0, vx: 0, vy: 0, hist: [] }, raf = 0;
      var apply = function () {
        el.style.setProperty('--tx', s.x.toFixed(1) + 'px');
        el.style.setProperty('--ty', s.y.toFixed(1) + 'px');
        el.style.setProperty('--tr', s.r.toFixed(2) + 'deg');
      };
      var bounds = function () {
        var a = area.getBoundingClientRect(), e = el.getBoundingClientRect();
        return { left: a.left - e.left, right: a.right - e.right, top: a.top - e.top, bottom: a.bottom - e.bottom };
      };
      el.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        cancelAnimationFrame(raf);
        el.setPointerCapture(e.pointerId);
        el.classList.add('grabbing');
        var sx = e.clientX - s.x, sy = e.clientY - s.y;
        s.hist = [{ x: e.clientX, y: e.clientY, t: e.timeStamp }];
        var move = function (ev) {
          s.x = ev.clientX - sx; s.y = ev.clientY - sy;
          s.hist.push({ x: ev.clientX, y: ev.clientY, t: ev.timeStamp });
          if (s.hist.length > 5) s.hist.shift();
          var h = s.hist, dt = (h[h.length - 1].t - h[0].t) || 16;
          s.r = clamp((h[h.length - 1].x - h[0].x) / dt * 6, -18, 18);
          apply();
        };
        var up = function (ev) {
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerup', up);
          el.removeEventListener('pointercancel', up);
          el.classList.remove('grabbing');
          var h = s.hist, dt = (h[h.length - 1].t - h[0].t) || 16;
          s.vx = (h[h.length - 1].x - h[0].x) / dt * 16;
          s.vy = (h[h.length - 1].y - h[0].y) / dt * 16;
          var glide = function () {
            s.x += s.vx; s.y += s.vy; s.vx *= 0.93; s.vy *= 0.93; s.r *= 0.92;
            apply();
            var b = bounds();
            if (b.left > 0) { s.x += b.left; s.vx = Math.abs(s.vx) * 0.6; }
            if (b.right < 0) { s.x += b.right; s.vx = -Math.abs(s.vx) * 0.6; }
            if (b.top > 0) { s.y += b.top; s.vy = Math.abs(s.vy) * 0.6; }
            if (b.bottom < 0) { s.y += b.bottom; s.vy = -Math.abs(s.vy) * 0.6; }
            apply();
            if (Math.abs(s.vx) + Math.abs(s.vy) > 0.3 || Math.abs(s.r) > 0.2) raf = requestAnimationFrame(glide);
          };
          if (reduce) { s.vx = s.vy = 0; }
          raf = requestAnimationFrame(glide);
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerup', up);
        el.addEventListener('pointercancel', up);
      });
    });
  });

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
