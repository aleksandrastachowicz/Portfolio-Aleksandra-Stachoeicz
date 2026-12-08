// Intro: "A [slot] Z", the slot flips through her coloured drawings, then reveals the page.
// Short (about 1.6 s), once per browser session; click or any key skips; skipped for reduced motion.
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
  setTimeout(done, 3200); // never hold the page longer than this
  // small thumbnails, shown as soon as each one arrives
  var ready = [];
  srcs.forEach(function (s) { var im = new Image(); im.onload = function () { ready.push(s); }; im.src = s; });
  var n = 0, shown = 0;
  var tick = setInterval(function () {
    if (!ready.length) return;
    var img = new Image(); img.alt = ''; img.src = ready[n % ready.length]; n++;
    slot.replaceChildren(img);
    if (++shown >= 8) { clearInterval(tick); setTimeout(done, 300); }
  }, 170);
})();
