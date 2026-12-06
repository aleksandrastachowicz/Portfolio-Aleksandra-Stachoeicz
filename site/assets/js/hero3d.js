// Hero: iridescent brand-coloured shapes float over the name, swap form every few seconds
// and drift away from the pointer. Pure decoration (aria-hidden); paused when off-screen.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const host = document.querySelector('[data-hero3d]');
if (host && window.WebGLRenderingContext) init(host).catch(() => {});

async function init(host) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -100, 100);

  const forms = [
    new THREE.TorusGeometry(0.62, 0.28, 48, 96),
    new RoundedBoxGeometry(1.1, 1.1, 1.1, 6, 0.24),
    new THREE.SphereGeometry(0.72, 64, 48),
    new THREE.ConeGeometry(0.75, 1.25, 4, 1),
    new THREE.CapsuleGeometry(0.38, 0.8, 12, 32),
    new THREE.TorusKnotGeometry(0.48, 0.17, 160, 24),
  ];
  const colors = [0xf60d78, 0xffcade, 0xbfa9fb, 0xa0ccff, 0xc5ed5e, 0xca005c];
  // Positions in hero-relative units (x: 0..1 left→right, y: 0..1 top→bottom) and size in px at 1440.
  const slots = [[0.08, 0.2, 90], [0.47, 0.12, 70], [0.9, 0.3, 110], [0.27, 0.62, 80], [0.66, 0.58, 100], [0.96, 0.78, 64]];
  const items = slots.map(([x, y, s], i) => {
    const mat = new THREE.MeshPhysicalMaterial({ color: colors[i], metalness: 0.35, roughness: 0.12, clearcoat: 1, iridescence: 1, iridescenceIOR: 1.5, iridescenceThicknessRange: [150, 650] });
    const mesh = new THREE.Mesh(forms[i % forms.length], mat);
    scene.add(mesh);
    return { mesh, x, y, s, form: i % forms.length, off: new THREE.Vector2(), vel: new THREE.Vector2(), spin: 0.2 + (i % 3) * 0.12, pop: 1, next: 2.5 + i * 0.6 };
  });

  host.appendChild(renderer.domElement);
  let W = 1, H = 1;
  const resize = () => {
    const r = host.getBoundingClientRect(); W = r.width; H = r.height;
    renderer.setSize(W, H, false);
    camera.left = 0; camera.right = W; camera.top = 0; camera.bottom = -H; camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(host);
  resize();

  const pointer = new THREE.Vector2(-9999, -9999);
  const zone = host.parentElement;
  zone.addEventListener('pointermove', (e) => { const r = host.getBoundingClientRect(); pointer.set(e.clientX - r.left, e.clientY - r.top); });
  zone.addEventListener('pointerleave', () => pointer.set(-9999, -9999));

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(host);
  const clock = new THREE.Clock();

  const place = (it, t) => {
    const scale = (it.s * Math.min(W / 1440, 1.2) * Math.max(0.55, Math.min(1, W / 900))) * it.pop;
    const bob = reduce ? 0 : Math.sin(t * 0.8 + it.x * 9) * 8;
    it.mesh.position.set(it.x * W + it.off.x, -(it.y * H + it.off.y + bob), 0);
    it.mesh.scale.setScalar(Math.max(scale, 0.001));
  };

  const frame = () => {
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    for (const it of items) {
      // Repel from pointer, spring back home (critically damped feel).
      const hx = it.x * W + it.off.x, hy = it.y * H + it.off.y;
      const dx = hx - pointer.x, dy = hy - pointer.y, d = Math.hypot(dx, dy), R = 180;
      if (d < R && d > 0.01) { const f = (1 - d / R) * 2400; it.vel.x += (dx / d) * f * dt; it.vel.y += (dy / d) * f * dt; }
      it.vel.x += -it.off.x * 40 * dt; it.vel.y += -it.off.y * 40 * dt;
      it.vel.multiplyScalar(Math.exp(-9 * dt));
      it.off.x += it.vel.x * dt; it.off.y += it.vel.y * dt;
      it.mesh.rotation.x += it.spin * dt; it.mesh.rotation.y += it.spin * 1.3 * dt;
      // Form swap: shrink, change geometry, grow back.
      it.next -= dt;
      if (it.next <= 0) {
        it.pop -= dt * 5;
        if (it.pop <= 0) { it.form = (it.form + 1) % forms.length; it.mesh.geometry = forms[it.form]; it.pop = 0.001; it.next = 4 + Math.random() * 3; it.growing = true; }
      } else if (it.growing) { it.pop = Math.min(1, it.pop + dt * 4); if (it.pop === 1) it.growing = false; }
      place(it, t);
    }
    renderer.render(scene, camera);
  };

  // Intro: shapes pop in one after another.
  items.forEach((it, i) => { it.pop = reduce ? 1 : 0.001; it.growing = !reduce; it.next = reduce ? Infinity : 3 + i * 0.7; });
  if (reduce) { items.forEach((it) => { it.mesh.rotation.set(0.5, 0.6, 0); place(it, 0); }); renderer.render(scene, camera); }
  else {
    items.forEach((it, i) => { it.growing = false; setTimeout(() => { it.growing = true; }, 120 + i * 110); });
    renderer.setAnimationLoop(frame);
  }
  host.classList.add('is-3d');
}
