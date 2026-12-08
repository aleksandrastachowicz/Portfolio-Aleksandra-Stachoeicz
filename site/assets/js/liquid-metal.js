// Liquid chrome for the Zachmurzenie logo clouds: the cloud outline is thickened into a mask,
// blurred into a bevel, and a flowing striped metal is shaded over it (after Paper's LiquidMetal).
(function () {
  var els = document.querySelectorAll('[data-lm]');
  if (!els.length) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var VS = 'attribute vec2 p;varying vec2 uv;void main(){uv=p*0.5+0.5;uv.y=1.0-uv.y;gl_Position=vec4(p,0.0,1.0);}';
  var FS = 'precision highp float;varying vec2 uv;uniform sampler2D m;uniform float t;uniform vec2 l;' +
    'float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}' +
    'float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.0-2.0*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}' +
    'float st(float x){float s=fract(x);return smoothstep(0.0,0.12,s)-smoothstep(0.42,0.6,s)+0.55*(smoothstep(0.62,0.7,s)-smoothstep(0.82,1.0,s));}' +
    'void main(){vec4 k=texture2D(m,uv);float a=k.g;if(a<0.01){gl_FragColor=vec4(0.0);return;}' +
    'float b=k.r;vec2 d=normalize(vec2(cos(1.2+l.x),sin(1.2+l.y)));' +
    'float x=(1.0-b)*2.4+dot(uv-0.5,d)*1.1-t*0.09+n(uv*vec2(5.0,3.0)+t*0.05)*0.18;' +
    'vec3 back=vec3(0.55,0.45,0.62);vec3 c=vec3(st(x+0.1),st(x+0.02),st(x-0.09));' +
    'vec3 col=mix(back*0.3,vec3(1.0),c);col=mix(col,col*vec3(1.0,0.62,0.84),0.45);col=mix(col,col*vec3(0.75,0.85,1.0),0.4*smoothstep(0.2,0.9,b));' +
    'col+=pow(max(0.0,1.0-abs(b-0.55)*3.0),6.0)*0.25;gl_FragColor=vec4(col*a,a);}';
  function build(el) {
    var vb = el.dataset.vb.split(' ').map(Number), path = new Path2D(el.dataset.d);
    var cv = document.createElement('canvas'); cv.className = 'lm'; el.appendChild(cv);
    var gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true });
    if (!gl) { cv.remove(); return; }
    var pad = vb[3] * 0.08, W = vb[2] + pad * 2, H = vb[3] + pad * 2;
    // mask: G = shape, R = bevel (distance from edge)
    var S = 2, mc = document.createElement('canvas'); mc.width = W * S / 2; mc.height = H * S / 2;
    var c2 = mc.getContext('2d'); var sc = mc.width / W;
    var shape = function (ctx, extra) { ctx.setTransform(sc, 0, 0, sc, pad * sc, pad * sc); ctx.fill(path, 'evenodd'); ctx.lineWidth = vb[3] * 0.06 + (extra || 0); ctx.lineJoin = 'round'; ctx.stroke(path); };
    var A = document.createElement('canvas'); A.width = mc.width; A.height = mc.height; var a = A.getContext('2d'); a.fillStyle = a.strokeStyle = '#fff'; shape(a);
    var B = document.createElement('canvas'); B.width = mc.width; B.height = mc.height; var bb = B.getContext('2d');
    bb.filter = 'blur(' + (mc.width * 0.012).toFixed(1) + 'px)'; bb.fillStyle = bb.strokeStyle = '#fff'; shape(bb, -vb[3] * 0.012);
    var ad = a.getImageData(0, 0, A.width, A.height).data, bd = bb.getImageData(0, 0, B.width, B.height).data;
    var out = c2.createImageData(mc.width, mc.height);
    for (var i = 0; i < ad.length; i += 4) { out.data[i] = bd[i + 3]; out.data[i + 1] = ad[i + 3]; out.data[i + 3] = 255; }
    var sh = function (ty, s) { var o = gl.createShader(ty); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    var P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P);
    if (!gl.getProgramParameter(P, gl.LINK_STATUS)) { cv.remove(); return; }
    gl.useProgram(P);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, out);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    var ut = gl.getUniformLocation(P, 't'), ul = gl.getUniformLocation(P, 'l');
    el.classList.add('lm-on');
    var svg = el.querySelector('svg');
    var size = function () { var q = svg.getBoundingClientRect(), k = q.width / vb[2]; cv.style.width = W * k + 'px'; cv.style.height = H * k + 'px'; cv.style.left = -pad * k + 'px'; cv.style.top = -pad * k + 'px'; var r = { width: W * k, height: H * k }, dpr = Math.min(devicePixelRatio || 1, 2); cv.width = r.width * dpr; cv.height = r.height * dpr; gl.viewport(0, 0, cv.width, cv.height); };
    size(); addEventListener('resize', size);
    var lx = 0, ly = 0, tlx = 0, tly = 0, vis = false, raf = 0, seed = Math.random() * 50;
    var tile = el.closest('.tile') || el;
    tile.addEventListener('pointermove', function (e) { var r = tile.getBoundingClientRect(); tlx = ((e.clientX - r.left) / r.width - 0.5) * 2.2; tly = ((e.clientY - r.top) / r.height - 0.5) * 2.2; });
    tile.addEventListener('pointerleave', function () { tlx = tly = 0; });
    var frame = function (now) {
      lx += (tlx - lx) * 0.05; ly += (tly - ly) * 0.05;
      gl.uniform1f(ut, reduce ? seed : seed + now / 1000); gl.uniform2f(ul, lx, ly);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (vis && !reduce) raf = requestAnimationFrame(frame);
    };
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; cancelAnimationFrame(raf); if (vis) raf = requestAnimationFrame(frame); }).observe(el);
    requestAnimationFrame(frame);
  }
  els.forEach(build);
})();
