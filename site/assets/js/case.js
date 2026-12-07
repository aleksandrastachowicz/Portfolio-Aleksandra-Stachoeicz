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

// Graphics gallery: colour zones, sliding chapter words, collage cut-ins, drawing/AI slider, depth parallax.
(function () {
  var gx = document.querySelector('.gx');
  if (!gx) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var zones = gx.querySelectorAll('[data-zone]');
  var zio = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) gx.dataset.zone = e.target.dataset.zone; });
  }, { rootMargin: '-45% 0px -45% 0px' });
  zones.forEach(function (z) { zio.observe(z); });
  addEventListener('scroll', function () {
    if (window.scrollY < 200) delete gx.dataset.zone;
  }, { passive: true });

  var words = gx.querySelectorAll('[data-slide]');
  if (!reduce) addEventListener('scroll', function () {
    requestAnimationFrame(function () {
      words.forEach(function (w) {
        var r = w.getBoundingClientRect();
        var t = (innerHeight - r.top) / (innerHeight + r.height);
        w.style.setProperty('--sl', ((0.5 - t) * 30).toFixed(1) + 'vw');
      });
    });
  }, { passive: true });

  var cio = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); cio.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px' });
  gx.querySelectorAll('[data-cut]').forEach(function (c) { cio.observe(c); });

  // Melt: the drawing dissolves top-down into the AI version with a pink dripping edge, driven by scroll
  // (or the hidden slider / arrow keys). The AI layer is displaced by its depth map, following the pointer.
  var VS = 'attribute vec2 p;varying vec2 uv;void main(){uv=p*0.5+0.5;uv.y=1.0-uv.y;gl_Position=vec4(p,0.0,1.0);}';
  var FS = 'precision mediump float;varying vec2 uv;uniform sampler2D img,dep,drw;uniform vec2 m,sc,sd;uniform float pr,t;uniform vec3 tox;' +
    'float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}' +
    'float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.0-2.0*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}' +
    'float fb(vec2 q){float s=0.0,a=0.5;for(int k=0;k<4;k++){s+=a*n(q);q*=2.03;a*=0.5;}return s;}' +
    'void main(){vec2 u=(uv-0.5)*sc+0.5;vec4 ai=texture2D(img,u);vec4 dr=texture2D(drw,(uv-0.5)*sd+0.5);' +
    'float col=n(vec2(uv.x*16.0,3.1))*0.7+n(vec2(uv.x*41.0,7.3))*0.3;float drops=pow(col,5.0)*0.55*smoothstep(0.0,0.5,pr);' +
    'float base=pr*1.4-0.25+0.015*sin(uv.x*19.0+t*0.7);' +
    'float d0=uv.y-base;float d1=uv.y-(base+0.035+drops);' +
    'float ai_on=1.0-smoothstep(-0.006,0.0,d0);float e=smoothstep(-0.01,0.004,d1);float goo=(1.0-ai_on)*(1.0-e);' +
    'float sh=pow(max(0.0,1.0-abs(d1+0.012)*70.0),2.0)*0.55+pow(max(0.0,n(uv*vec2(60.0,9.0)+t*0.3)-0.55)*2.2,3.0)*0.5;' +
    'vec3 liquid=tox*(0.75+0.5*fb(uv*vec2(8.0,3.0)-t*0.1))+vec3(sh);' +
    'vec3 c=mix(ai.rgb,dr.rgb,e);c=mix(c,liquid,goo*step(0.002,pr)*step(pr,0.995)*0.97);gl_FragColor=vec4(c,1.0);}';
  var load = function (src) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = src; }); };
  var setup = function (cv) {
    var gl = cv.getContext('webgl');
    if (!gl) return;
    var box = cv.parentElement, input = box.querySelector('input'), meter = box.querySelector('.gx-meter i');
    Promise.all([load(cv.dataset.depth), load(cv.dataset.map), load(cv.dataset.draw)]).then(function (ims) {
      var sh = function (ty, s) { var o = gl.createShader(ty); gl.shaderSource(o, s); gl.compileShader(o); return o; };
      var P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); gl.useProgram(P);
      var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      var loc = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      ['img', 'dep', 'drw'].forEach(function (name, i) {
        var tx = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tx);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, ims[i]);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.uniform1i(gl.getUniformLocation(P, name), i);
      });
      var U = function (n) { return gl.getUniformLocation(P, n); };
      var um = U('m'), us = U('sc'), ud = U('sd'), up = U('pr'), ut = U('t');
      var green = [].indexOf.call(document.querySelectorAll('[data-depth]'), cv) % 2;
      gl.uniform3f(U('tox'), green ? 0.62 : 0.97, green ? 1.0 : 0.05, green ? 0.08 : 0.47);
      box.classList.add('gl');
      var tx = 0, ty = 0, cx = 0, cy = 0, over = false, vis = false, raf = 0, manual = false, prog = 0, shown = 0;
      var size = function () {
        var r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
        cv.width = r.width * dpr; cv.height = r.height * dpr; gl.viewport(0, 0, cv.width, cv.height);
        var ca = r.width / r.height, ia = ims[0].width / ims[0].height, da = ims[2].width / ims[2].height;
        gl.uniform2f(us, ca > ia ? 1 : ca / ia, ca > ia ? ia / ca : 1);
        gl.uniform2f(ud, ca > da ? 1 : ca / da, ca > da ? da / ca : 1);
      };
      size(); addEventListener('resize', size);
      box.addEventListener('pointermove', function (e) {
        var r = box.getBoundingClientRect(); over = true;
        tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      });
      box.addEventListener('pointerleave', function () { over = false; });
      cv.dataset.mapless = '1';
      input.addEventListener('input', function () { manual = true; prog = input.value / 100; });
      // melt only while the pointer is on the card (tap toggles on touch), slowly
      box.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { manual = false; prog = 1; } });
      box.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && !manual) prog = 0; });
      box.addEventListener('click', function () { prog = prog > 0.5 ? 0 : 1; input.value = prog * 100; });
      var frame = function (now) {
        if (!over) { tx = reduce ? 0 : Math.sin(now / 1700) * 0.7; ty = reduce ? 0 : Math.cos(now / 2300) * 0.5; }
        cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06; shown += (prog - shown) * (reduce ? 1 : 0.018);
        if (meter) meter.style.transform = 'scaleX(' + shown.toFixed(3) + ')';
        gl.uniform2f(um, 0, 0); gl.uniform1f(up, shown); gl.uniform1f(ut, now / 1000);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        if (vis) raf = requestAnimationFrame(frame);
      };
      new IntersectionObserver(function (es) {
        vis = es[0].isIntersecting; cancelAnimationFrame(raf); if (vis) raf = requestAnimationFrame(frame);
      }).observe(cv);
    }).catch(function () {});
  };
  gx.querySelectorAll('[data-depth]').forEach(setup);
})();

// Get Sh*t Done: a working prototype of the idea
(function () {
  var el = document.querySelector('[data-gid]');
  if (!el) return;
  var D = JSON.parse(el.dataset.gid), lvl = 2, pts = 0;
  var steps = el.querySelector('.gd-steps'), go = el.querySelector('.gd-go'), badge = el.querySelector('.gd-badge');
  var feet = el.querySelectorAll('.gd-foot'), ptsEl = el.querySelector('.gd-pts b');
  var cards = el.querySelectorAll('.gd-card');
  cards.forEach(function (c) { c.addEventListener('click', function () { cards.forEach(function (x) { x.classList.toggle('on', x === c); }); c.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' }); }); });
  el.querySelectorAll('[data-lvl]').forEach(function (b) {
    b.addEventListener('click', function () {
      lvl = +b.dataset.lvl;
      el.querySelectorAll('[data-lvl]').forEach(function (x) { x.setAttribute('aria-checked', x === b); });
    });
  });
  var update = function () {
    var all = steps.querySelectorAll('.gd-check'), on = steps.querySelectorAll('.gd-check[aria-pressed="true"]');
    var k = all.length ? Math.round(on.length / all.length * feet.length) : 0;
    feet.forEach(function (f, i) { f.classList.toggle('on', i < k); });
    ptsEl.textContent = pts;
    if (all.length && on.length === all.length) { badge.hidden = false; }
  };
  var build = function () {
    steps.innerHTML = ''; pts = 0; badge.hidden = true;
    var list = lvl === 1 ? D.steps.slice(0, 3) : D.steps, i = 0;
    list.forEach(function (s) {
      var add = function (txt, sub) {
        var li = document.createElement('li'); li.style.setProperty('--i', i++);
        if (sub) li.className = 'sub';
        var sp = document.createElement('span'); sp.textContent = txt;
        var cb = document.createElement('button'); cb.type = 'button'; cb.className = 'gd-check'; cb.textContent = '✓';
        cb.setAttribute('aria-pressed', 'false'); cb.setAttribute('aria-label', txt);
        cb.addEventListener('click', function () {
          var on = cb.getAttribute('aria-pressed') !== 'true';
          cb.setAttribute('aria-pressed', on); li.classList.toggle('done', on); pts += on ? 10 : -10; update();
        });
        li.appendChild(sp); li.appendChild(cb); steps.appendChild(li);
      };
      if (lvl === 3) { s[1].forEach(function (x) { add(x, true); }); } else add(s[0]);
    });
    go.hidden = true; update();
  };
  go.addEventListener('click', build);
  el.querySelector('.gd-again').addEventListener('click', function () { steps.innerHTML = ''; badge.hidden = true; go.hidden = false; pts = 0; update(); });
})();

// Collage strip: vertical scroll moves the prints sideways
(function () {
  var tr = document.querySelector('[data-track]');
  if (!tr || matchMedia('(prefers-reduced-motion: reduce), (max-width: 820px)').matches) return;
  var row = tr.querySelector('.gx-collages');
  var size = function () { tr.style.setProperty('--th', (row.scrollWidth - innerWidth + innerHeight) + 'px'); };
  var move = function () {
    var r = tr.getBoundingClientRect(), max = row.scrollWidth - innerWidth;
    var p = Math.max(0, Math.min(1, -r.top / (r.height - innerHeight)));
    row.style.setProperty('--tx', (-p * max).toFixed(0) + 'px');
  };
  addEventListener('load', function () { size(); move(); }); addEventListener('resize', size);
  addEventListener('scroll', function () { requestAnimationFrame(move); }, { passive: true }); size();
})();
