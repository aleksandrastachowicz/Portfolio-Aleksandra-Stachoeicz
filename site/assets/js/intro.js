// noth.in-style intro: "A [slot] Z", the slot flips through 3D characters, then reveals the name.
// Once per browser session; click / any key skips; skipped entirely for reduced motion.
(function () {
  var intro = document.getElementById('intro');
  if (!intro) return;
  var seen = false;
  try { seen = sessionStorage.getItem('as-intro') === '1'; } catch (e) {}
  if (seen || matchMedia('(prefers-reduced-motion: reduce)').matches) { intro.remove(); return; }
  document.documentElement.classList.add('intro-on');
  var srcs = JSON.parse(intro.dataset.frames);
  var slot = intro.querySelector('.intro-slot');
  var finished = false;
  function done() {
    if (finished) return; finished = true;
    try { sessionStorage.setItem('as-intro', '1'); } catch (e) {}
    intro.classList.add('done');
    document.documentElement.classList.remove('intro-on');
    setTimeout(function () { intro.remove(); }, 600);
  }
  intro.addEventListener('click', done);
  addEventListener('keydown', done, { once: true });
  setTimeout(done, 4000); // safety net
  // Key out the flat grey studio background so the characters sit on the page colour.
  function keyed(src) {
    return new Promise(function (res) {
      var im = new Image(); im.crossOrigin = 'anonymous';
      im.onload = function () {
        try {
          var c = document.createElement('canvas'); c.width = c.height = 384;
          var x = c.getContext('2d'); x.drawImage(im, 0, 0, 384, 384);
          var d = x.getImageData(0, 0, 384, 384), p = d.data, r0 = p[0], g0 = p[1], b0 = p[2];
          for (var i = 0; i < p.length; i += 4) { var k = Math.abs(p[i] - r0) + Math.abs(p[i + 1] - g0) + Math.abs(p[i + 2] - b0); p[i + 3] = k < 18 ? 0 : k < 40 ? Math.round((k - 18) / 22 * 255) : 255; }
          x.putImageData(d, 0, 0); res(c.toDataURL('image/png'));
        } catch (e) { res(null); }
      };
      im.onerror = function () { res(null); };
      im.src = src;
    });
  }
  Promise.all(srcs.map(keyed)).then(function (frames) {
    frames = frames.filter(Boolean);
    if (!frames.length) return done();
    var n = 0, total = 8;
    var tick = setInterval(function () {
      var img = new Image(); img.alt = ''; img.src = frames[n % frames.length];
      slot.replaceChildren(img);
      if (++n >= total) { clearInterval(tick); setTimeout(done, 260); }
    }, 175);
  });
})();
