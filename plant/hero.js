// Runs the digital twin from demos/smart-factory (same controller, same plant) as the page's cover.
import * as THREE from 'three';
import { FactorySim } from '../demos/smart-factory/js/simulator.js';
import {
  BELTS, beltLength, beltDir, pointOn, SORTER, MACHINES, PUSHERS, SENSORS, REMOVERS, PANEL, BELT_WIDTH, BELT_SPEED,
} from '../demos/smart-factory/js/layout.js';
import { partWorld } from '../demos/smart-factory/js/view2d.js';

const TOP = 0.86;
const C = { floor: 0x2338b8, line: 0x3f55d6, frame: 0x9fb0ff, belt: '#11185c', stripe: '#1c2680', body: 0xf4f6ff, dark: 0x141c6e, robot: 0xffc21a, G: 0xffc21a, B: 0xffffff, red: 0xe5322d };

export function mount(el, ui) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  el.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 200);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x3347c9, 1.9));
  const sun = new THREE.DirectionalLight(0xffffff, 2.1);
  sun.position.set(-5, 15, 9); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 12, bottom: -12, near: 1, far: 45 });
  sun.target.position.set(5.6, 0, 0); scene.add(sun, sun.target);

  const mat = (color, x = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, ...x });
  const M = { frame: mat(C.frame), body: mat(C.body), dark: mat(C.dark), robot: mat(C.robot), red: mat(C.red), G: mat(C.G), B: mat(C.B) };
  const box = (w, h, d, m, x, y, z, p = scene) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; p.add(b); return b;
  };
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), new THREE.ShadowMaterial({ color: 0x0a1050, opacity: 0.42 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  const tex = () => {
    const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
    g.fillStyle = C.belt; g.fillRect(0, 0, 64, 64); g.fillStyle = C.stripe; for (let i = 0; i < 64; i += 16) g.fillRect(i, 0, 6, 64);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  const belts = {}, pushers = {}, leds = {}, machines = {}, lamps = {}, parts = new Map();
  for (const [id, b] of Object.entries(BELTS)) {
    const L = beltLength(b), [dx, dz] = beltDir(b), g = new THREE.Group(), [mx, mz] = pointOn(b, L / 2);
    g.position.set(mx, 0, mz); g.rotation.y = -Math.atan2(dz, dx); scene.add(g);
    const t = tex(); t.repeat.set(L / 0.5, 1);
    box(L, 0.08, BELT_WIDTH, new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), 0, TOP - 0.04, 0, g);
    for (const s of [1, -1]) box(L, 0.14, 0.06, M.frame, 0, TOP - 0.06, s * (BELT_WIDTH / 2 + 0.03), g);
    for (let s = -L / 2 + 0.3; s <= L / 2 - 0.2; s += Math.max(1.4, L / 5)) for (const k of [1, -1]) box(0.06, TOP - 0.1, 0.06, M.frame, s, (TOP - 0.1) / 2, k * BELT_WIDTH / 2, g);
    belts[id] = t;
  }
  box(SORTER.size, TOP - 0.06, SORTER.size, M.dark, SORTER.center[0], (TOP - 0.06) / 2, SORTER.center[1]);
  const wheels = new THREE.Group(); wheels.position.set(SORTER.center[0], TOP - 0.05, SORTER.center[1]); scene.add(wheels);
  for (const x of [-0.28, 0, 0.28]) for (const z of [-0.28, 0, 0.28]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 14), M.frame); w.rotation.z = Math.PI / 2; w.position.set(x, 0, z); wheels.add(w);
  }
  for (const [id, mc] of Object.entries(MACHINES)) {
    const [x1, z1, x2, z2] = mc.rect, g = new THREE.Group(), w = x2 - x1, d = z2 - z1;
    g.position.set((x1 + x2) / 2, 0, (z1 + z2) / 2); scene.add(g);
    box(w, 0.12, d, M.dark, 0, 0.06, 0, g); box(w * 0.42, 2, d * 0.9, M.body, w * 0.24, 1, 0, g);
    const r = new THREE.Group(); r.position.set(-w * 0.22, 0.12, 0); g.add(r); box(0.5, 0.5, 0.5, M.robot, 0, 0.25, 0, r);
    const sh = new THREE.Group(); sh.position.y = 0.55; r.add(sh); box(0.22, 1.1, 0.22, M.robot, 0, 0.5, 0, sh);
    const eb = new THREE.Group(); eb.position.y = 1.05; sh.add(eb); box(0.9, 0.18, 0.18, M.robot, 0.42, 0, 0, eb);
    machines[id] = { sh, eb, pos: new THREE.Vector3(w * 0.24, 1.1, 0).add(g.position) };
  }
  for (const [id, p] of Object.entries(PUSHERS)) {
    const g = new THREE.Group(); g.position.set(p.body[0], 0, p.body[1]); g.rotation.y = -Math.atan2(p.dir[1], p.dir[0]); scene.add(g);
    box(0.5, 0.32, 0.55, M.red, -0.12, TOP + 0.1, 0, g); box(0.08, TOP - 0.05, 0.08, M.frame, -0.12, (TOP - 0.05) / 2, 0, g);
    const m = new THREE.Group(); g.add(m); box(0.6, 0.06, 0.06, M.frame, -0.1, TOP + 0.1, 0, m); box(0.05, 0.26, 0.6, M.body, 0.2, TOP + 0.1, 0, m); pushers[id] = m;
  }
  for (const s of SENSORS) {
    let x, z, side = [0, 0.48];
    if (s.belt === 'WS') { [x, z] = SORTER.center; side = [0.62, 0]; } else { [x, z] = pointOn(BELTS[s.belt], s.s); side = Math.abs(beltDir(BELTS[s.belt])[0]) > 0.5 ? [0, (z <= 0 ? -1 : 1) * 0.48] : [0.48, 0]; }
    box(0.05, TOP + 0.05, 0.05, M.frame, x + side[0], (TOP + 0.05) / 2, z + side[1]);
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 10), mat(C.dark)); l.position.set(x + side[0], TOP + 0.12, z + side[1]); scene.add(l); leds[s.key] = l.material;
  }
  for (const r of Object.values(REMOVERS)) { const b = BELTS[r.belt], [x, z] = pointOn(b, beltLength(b) + 0.25); box(0.55, TOP, 0.75, M.dark, x, TOP / 2, z); }
  const [tx, tz] = PANEL.tower; box(0.08, 1.9, 0.08, M.frame, tx, 0.95, tz);
  [['lampRed', C.red, 2.3], ['lampYellow', 0xffc21a, 2.1], ['lampGreen', 0x35d07f, 1.9]].forEach(([id, c, y]) => {
    const l = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.19, 20), mat(c, { transparent: true, opacity: 0.4 })); l.position.set(tx, y, tz); scene.add(l); lamps[id] = { m: l.material, c };
  });
  const geo = { raw: new THREE.BoxGeometry(0.38, 0.32, 0.38), lid: new THREE.CylinderGeometry(0.22, 0.22, 0.12, 28), base: new THREE.CylinderGeometry(0.22, 0.22, 0.24, 28) };

  const sim = new FactorySim({ seed: Date.now() & 0xffff });
  sim.run(0.5); sim.command('reset'); sim.run(0.5); sim.command('start'); sim.run(75);
  let ang = 0, tAng = 0;
  const size = () => {
    const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h); cam.aspect = w / h;
    const narrow = w < 820;
    // keep the line on the right half on wide screens, centred on phones
    cam.fov = narrow ? 38 : 30;
    if (narrow) cam.clearViewOffset(); else cam.setViewOffset(w, h, -w * 0.255, h * 0.0, w, h);
    cam.userData = { r: narrow ? 24 : Math.max(33, 33 * (1.6 / (w / h))) }; cam.updateProjectionMatrix();
  };
  size(); new ResizeObserver(size).observe(el);
  el.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { const b = el.getBoundingClientRect(); tAng = ((e.clientX - b.left) / b.width - 0.5) * 0.35; } });

  let vis = true, last = performance.now(), acc = 0, state = '';
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; last = performance.now(); }).observe(el);
  const frame = (now) => {
    requestAnimationFrame(frame);
    if (!vis || document.hidden) { last = now; return; }
    const dt = Math.min((now - last) / 1000, 0.1); last = now; acc += dt;
    while (acc >= 0.02) { sim.step(0.02); acc -= 0.02; }
    const s = sim.snapshot(), O = s.outputs, I = s.inputs;
    for (const [id, t] of Object.entries(belts)) if (O[id.toLowerCase()]) t.offset.x -= BELT_SPEED * dt / 0.5;
    for (const [id, m] of Object.entries(pushers)) m.position.x = (s.pushers[id] ?? 0) * 0.85;
    for (const k of Object.keys(leds)) { leds[k].color.setHex(I[k] ? 0xffc21a : C.dark); leds[k].emissive.setHex(I[k] ? 0xffa800 : 0); }
    wheels.rotation.y += ((O.wsLeft ? 0.78 : O.wsRight ? -0.78 : 0) - wheels.rotation.y) * Math.min(1, dt * 8);
    for (const [id, m] of Object.entries(machines)) { const st = s.machines[id].state, a = st === 'loading' ? 1.2 : st === 'unloading' ? -1.2 : 0, b = st === 'machining' ? -0.2 : 0.35; m.sh.rotation.y += (a - m.sh.rotation.y) * Math.min(1, dt * 3); m.eb.rotation.z += (b - m.eb.rotation.z) * Math.min(1, dt * 3); }
    for (const [id, l] of Object.entries(lamps)) { l.m.opacity = O[id] ? 1 : 0.35; l.m.emissive.setHex(O[id] ? l.c : 0); }
    const seen = new Set();
    for (const p of s.parts) {
      seen.add(p.id); const key = p.kind + p.color; let m = parts.get(p.id);
      if (m && m.userData.key !== key) { scene.remove(m); m = null; }
      if (!m) { m = new THREE.Mesh(geo[p.kind] || geo.raw, M[p.color] || M.frame); m.castShadow = true; m.userData.key = key; scene.add(m); parts.set(p.id, m); }
      if (MACHINES[p.lane]) m.position.copy(machines[p.lane].pos); else { const w = partWorld(p, s); if (w) m.position.set(w[0], TOP + (p.kind === 'raw' ? 0.16 : p.kind === 'lid' ? 0.06 : 0.12), w[1]); }
    }
    for (const [id, m] of parts) if (!seen.has(id)) { scene.remove(m); parts.delete(id); }
    ang += (tAng - ang) * Math.min(1, dt * 3);
    const r = cam.userData.r; cam.position.set(5.8 + Math.sin(ang - 0.62) * r * 0.7, r * 0.66, Math.cos(ang - 0.62) * r * 0.7); cam.lookAt(5.8, 0.2, 0.3);
    renderer.render(scene, cam);
    const moving = Object.keys(belts).some((id) => O[id.toLowerCase()]);
    const ns = s.hmi.estop ? 'stopped' : moving ? 'running' : 'waiting';
    if (ns !== state) { state = ns; ui.onState(ns); }
    ui.onTick?.(s);
  };
  requestAnimationFrame(frame);
  return {
    stop() { sim.command('estop', true); },
    start() { sim.command('estop', false); setTimeout(() => sim.command('reset'), 250); setTimeout(() => sim.command('start'), 700); },
    sim, renderer,
  };
}
