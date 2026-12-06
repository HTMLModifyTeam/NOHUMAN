import * as THREE from 'three';
import { sceneSpr } from '../../main.js';
import { ob } from '../city/objects.js';
import { gateSignTexture } from '../textures/GateSign.js';
import { noHumanTexture } from '../textures/NoHumanTexture.js';
import { box, cyl, mat, sceneGeo } from '../utils/GeoUtils.js';
import { R } from '../utils/Random.js';

// ================= 柵と門 =================

/**
 * Builds a rectangular fence with a gate opening in the middle of each side.
 * @param {THREE.Vector3|{x,y,z}|number[]} position  Center of the enclosure (y = ground level)
 * @param {object} [o]  Optional overrides
 */
export function buildFence(position = [0, 0], o = {}) {
  const [px, pz] = Array.isArray(position) ? [position[0] ?? 0, position[1] ?? 0] : [position.x ?? 0, position.z ?? 0];

  const {
    hx = 22, hz = 17,          // half extents of the enclosure
    gate = 2.3,                // half-width of the gate openings
    height = 2.3,              // picket height
    postHeight = 2.5,          // structural post height
    spacing = 1,               // picket spacing
    postEvery = 4,             // every Nth picket becomes a thick post
    railsY = [0.15, 1.2, 2.25],
    color = 0x8E969C,
    postColor = 0x6F777D,
  } = o;

  // Fence runs: [x0, x1, z0, z1] in local space (gate gaps are omitted)
  const runs = [
    [-hx, -gate, -hz, -hz], [gate, hx, -hz, -hz],   // north
    [-hx, -gate,  hz,  hz], [gate, hx,  hz,  hz],   // south
    [-hx, -hx, -hz, -gate], [-hx, -hx, gate, hz],   // west
    [ hx,  hx, -hz, -gate], [ hx,  hx, gate, hz],   // east
  ];

  const pickets = [], posts = [], seen = new Set();
  const addPost = (x, z) => {
    const k = x.toFixed(2) + ',' + z.toFixed(2);    // dedupe shared corners
    if (!seen.has(k)) { seen.add(k); posts.push([x, z]); }
  };

  for (const [x0, x1, z0, z1] of runs) {
    const horizontal = z0 === z1;
    const L = horizontal ? x1 - x0 : z1 - z0;
    const n = Math.max(1, Math.round(L / spacing));

    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const x = px + x0 + (x1 - x0) * t;
      const z = pz + z0 + (z1 - z0) * t;
      if (i === 0 || i === n || i % postEvery === 0) addPost(x, z);
      else pickets.push([x, z]);
    }

    // Rails: one box per run per height
    const cx = px + (x0 + x1) / 2, cz = pz + (z0 + z1) / 2;
    for (const y of railsY) {
      if (horizontal) box(L, 0.08, 0.06, color, cx, y, cz);
      else box(0.06, 0.08, L, color, cx, y, cz);
    }
  }

  // Instanced helper
  const m4 = new THREE.Matrix4();
  const instance = (geo, col, list, y) => {
    const im = new THREE.InstancedMesh(geo, mat(col), list.length);
    list.forEach(([x, z], i) => {
      m4.makeTranslation(x, y, z);
      im.setMatrixAt(i, m4);
    });
    im.instanceMatrix.needsUpdate = true;
    im.frustumCulled = false;
    sceneGeo.add(im);
    return im;
  };

  // Pickets with pointed tips, plus capped structural posts
  instance(new THREE.CylinderGeometry(0.03, 0.03, height, 6), color,     pickets, height / 2);
  instance(new THREE.ConeGeometry(0.045, 0.12, 6),            color,     pickets, height + 0.06);
  instance(new THREE.BoxGeometry(0.14, postHeight, 0.14),     postColor, posts,   postHeight / 2);
  instance(new THREE.BoxGeometry(0.22, 0.06, 0.22),           postColor, posts,   postHeight + 0.03);
}

const SEC_CAM_SHARED = {
  body: new THREE.BoxGeometry(0.3, 0.26, 0.6),
  hood: new THREE.BoxGeometry(0.36, 0.05, 0.7),
  lens: new THREE.CylinderGeometry(0.09, 0.09, 0.06, 16).rotateX(Math.PI / 2),
  led: new THREE.SphereGeometry(0.04, 8, 6),
  cap: new THREE.BoxGeometry(0.16, 0.06, 0.16),
  bodyMat: null,
  hoodMat: null,
  lensMat: null,
  capMat: null,
};

// 防犯カメラ
export const secCams = [];
export function secCam(position = [0, 0], o = {}) {
  const [x, z] = Array.isArray(position) ? [position[0] ?? 0, position[1] ?? 0] : [position.x ?? 0, position.z ?? 0];

  const {
    height = 3.4,
    broken = false,
    yaw = broken ? 2.4 : 0,
    poleColor = 0xA9B2B8,
    ledColor = 0xE0392B,
  } = o;

  const S = SEC_CAM_SHARED;
  S.bodyMat ??= mat(0xF4F6F7);
  S.hoodMat ??= mat(0xA9B2B8);
  S.lensMat ??= mat(0x222428);
  S.capMat ??= mat(0xA9B2B8);

  cyl(0.06, 0.07, height, poleColor, x, 0, z, 8);

  const g = new THREE.Group();
  g.position.set(x, height + 0.05, z);
  g.rotation.order = 'YXZ';
  g.rotation.y = yaw;

  const cap = new THREE.Mesh(S.cap, S.capMat);
  cap.position.y = -0.03;
  g.add(cap);

  const arm = new THREE.Group();
  arm.rotation.x = -0.32;
  g.add(arm);

  const body = new THREE.Mesh(S.body, S.bodyMat);
  body.position.z = -0.22;
  arm.add(body);

  const hood = new THREE.Mesh(S.hood, S.hoodMat);
  hood.position.set(0, 0.155, -0.24);
  arm.add(hood);

  const lens = new THREE.Mesh(S.lens, S.lensMat);
  lens.position.z = -0.54;
  arm.add(lens);

  const led = new THREE.Mesh(S.led, new THREE.MeshBasicMaterial({ color: ledColor }));
  led.position.set(0.12, 0.09, -0.52);
  arm.add(led);

  sceneGeo.add(g);

  if (broken) {
    arm.rotation.x = 0.95;
    arm.rotation.z = 0.35;
    led.visible = false;
  } else secCams.push({ g, led, ph: R(0, 1) });

  ob(x, z, 0.25);
  return g;
}

export function buildGate(x, z) {
  const STEEL = 0xC5CCD1, DARK = 0x5D6A73, RED = 0xE0392B, YELLOW = 0xF2B705, BLACK = 0x1B1B1B;
  const g = {};

  // ---- Ground: hazard strip on both approaches (stacked at different heights to avoid z-fighting)
  for (const dz of [-0.9, 2.1]) {
    box(6.4, 0.02, 0.5, BLACK, x, 0.01, z + dz);
    box(6.2, 0.03, 0.3, YELLOW, x, 0.015, z + dz);
  }

  // ---- Pillars: base plate, shaft, hazard band, cap
  for (const sx of [-2.6, 2.6]) {
    box(0.7, 0.12, 0.7, DARK, x + sx, 0.06, z);
    box(0.36, 4.2, 0.36, STEEL, x + sx, 2.1, z);
    box(0.4, 0.45, 0.4, YELLOW, x + sx, 0.45, z);
    box(0.41, 0.08, 0.41, BLACK, x + sx, 0.24, z);
    box(0.41, 0.08, 0.41, BLACK, x + sx, 0.66, z);
    box(0.5, 0.1, 0.5, DARK, x + sx, 4.25, z);
  }

  // ---- Header: sign board, trim, top beam
  box(6.2, 1.25, 0.3, 0xFFFFFF, x, 3.55, z);
  box(6.5, 0.16, 0.5, DARK, x, 4.25, z);
  box(5.2, 0.08, 0.34, RED, x, 2.86, z);
  box(6.2, 0.06, 0.34, DARK, x, 2.93, z);        // under-trim
  box(6.2, 0.06, 0.34, DARK, x, 4.17, z);               // top trim

  // Rooftop camera + warning lamps
  box(0.34, 0.22, 0.46, BLACK, x, 4.45, z);
  box(0.12, 0.12, 0.1, 0x66CCFF, x, 4.45, z + 0.27);   // lens
  for (const sx of [-2.6, 2.6]) {
    cyl(0.12, 0.12, 0.2, RED, x + sx, 4.4, z);
  }

  // Signboard faces (front/back)
  for (const s of [1, -1]) {
    const p = new THREE.Mesh(
      new THREE.PlaneGeometry(5.9, 1.2),
      new THREE.MeshBasicMaterial({ map: gateSignTexture() })
    );
    p.position.set(x, 3.55, z + s * 0.16);
    if (s < 0) p.rotation.y = Math.PI;
    sceneSpr.add(p);
  }

  // ---- Reader posts (collision stays the same as before)
  for (const sx of [-1.5, 1.5]) {
    box(0.5, 0.08, 1.5, DARK, x + sx, 0.04, z + 0.9);          // base
    box(0.34, 1.05, 1.3, 0xE4E8EB, x + sx, 0.6, z + 0.9);      // body
    box(0.36, 0.06, 0.46, RED, x + sx, 1.13, z + 1.3);          // red cap
    box(0.3, 0.04, 1.34, STEEL, x + sx, 1.14, z + 0.9);         // top plate
    box(0.2, 0.2, 0.32, BLACK, x + sx, 1.0, z + 1.3);           // display
    box(0.06, 0.06, 0.06, 0xFF3B30, x + sx, 1.0, z + 1.47);     // status LED
    box(0.2, 0.03, 0.14, BLACK, x + sx, 0.85, z + 1.3);         // card slot
    for (const dz of [0.35, 0.7, 1.1, 1.45]) ob(x + sx, z + dz, 0.19);
  }
  for (const sx of [-2.6, 2.6]) ob(x + sx, z, 0.26);

  // ---- Laser barrier between the readers (kept in return value so it can pulse)
  const laser = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.14), new THREE.MeshBasicMaterial({
    color: 0xFF3B30,
    transparent: true,
    opacity: 0.45,
    side: THREE.DoubleSide,
    depthWrite: false
  }));
  laser.position.set(x, 0.95, z + 1.0);
  sceneSpr.add(laser);
  g.laser = laser;

  // ---- Prohibition sign on a pole (with base and cap)
  cyl(0.18, 0.18, 0.08, DARK, x - 4.2, 0, z + 0.3);
  cyl(0.06, 0.06, 2.2, 0x8E9399, x - 4.2, 0, z + 0.3);
  cyl(0.09, 0.09, 0.06, DARK, x - 4.2, 2.2, z + 0.3);
  const d = new THREE.Mesh(
    new THREE.CircleGeometry(0.62, 40),
    new THREE.MeshBasicMaterial({ map: noHumanTexture(), side: THREE.DoubleSide })
  );
  d.position.set(x - 4.2, 2.4, z + 0.38);
  sceneSpr.add(d);

  return g;
}