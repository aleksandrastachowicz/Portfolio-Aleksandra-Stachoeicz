// 3D AS logo: extruded from the brand SVG, iridescent rose material, follows the pointer.
// Progressive enhancement: the static SVG stays visible until the canvas is ready.
import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const host = document.querySelector('[data-logo3d]');
if (host) init(host).catch(() => host.classList.remove('is-3d'));

async function init(host) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const svgText = await (await fetch('/assets/img/logo-as.svg')).text();
  const data = new SVGLoader().parse(svgText);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(30, 1, 10, 4000);
  camera.position.set(0, 0, 640);

  const material = new THREE.MeshPhysicalMaterial({
    color: 0xf60d78, metalness: 0.55, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.08,
    iridescence: 1, iridescenceIOR: 1.45, iridescenceThicknessRange: [180, 720],
  });
  const group = new THREE.Group();
  for (const path of data.paths) {
    for (const shape of SVGLoader.createShapes(path)) {
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 34, bevelEnabled: true, bevelThickness: 6, bevelSize: 3, bevelSegments: 6, curveSegments: 24 });
      group.add(new THREE.Mesh(geo, material));
    }
  }
  const box = new THREE.Box3().setFromObject(group);
  const c = box.getCenter(new THREE.Vector3());
  group.children.forEach((m) => m.geometry.translate(-c.x, -c.y, -c.z));
  group.scale.y = -1; // SVG y axis points down
  const pivot = new THREE.Group();
  pivot.add(group);
  scene.add(pivot);

  host.appendChild(renderer.domElement);
  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(host);
  resize();

  // Pointer target; critically damped follow (no overshoot).
  const target = { x: 0, y: 0 };
  host.addEventListener('pointermove', (e) => {
    const r = host.getBoundingClientRect();
    target.y = ((e.clientX - r.left) / r.width - 0.5) * 1.1;
    target.x = ((e.clientY - r.top) / r.height - 0.5) * 0.7;
  });
  host.addEventListener('pointerleave', () => { target.x = 0; target.y = 0; });

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(host);
  const clock = new THREE.Clock();
  const frame = () => {
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    const k = 1 - Math.pow(0.002, dt);
    pivot.rotation.y += (target.y + Math.sin(t * 0.4) * 0.25 - pivot.rotation.y) * Math.min(k * 6, 1);
    pivot.rotation.x += (target.x - pivot.rotation.x) * Math.min(k * 6, 1);
    renderer.render(scene, camera);
  };
  if (reduce) { pivot.rotation.set(-0.12, 0.35, 0); renderer.render(scene, camera); }
  else renderer.setAnimationLoop(frame);
  host.classList.add('is-3d');
}
