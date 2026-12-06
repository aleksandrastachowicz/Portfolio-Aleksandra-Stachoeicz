// Tiles: a pill follows the pointer inside the tile; parallax tilt from pointer position.
(function () {
  if (matchMedia('(hover: none)').matches) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-tile]').forEach(function (tile) {
    var media = tile.querySelector('.tile-media');
    var cta = tile.querySelector('.tile-cta');
    media.addEventListener('pointermove', function (e) {
      var r = media.getBoundingClientRect();
      var x = e.clientX - r.left, y = e.clientY - r.top;
      cta.style.transform = 'translate(' + (x - cta.offsetWidth / 2) + 'px,' + (y - cta.offsetHeight / 2) + 'px)';
      if (!reduce) {
        media.style.setProperty('--px', ((x / r.width) - 0.5).toFixed(3));
        media.style.setProperty('--py', ((y / r.height) - 0.5).toFixed(3));
      }
    });
    media.addEventListener('pointerleave', function () {
      media.style.setProperty('--px', 0); media.style.setProperty('--py', 0);
    });
  });
})();
