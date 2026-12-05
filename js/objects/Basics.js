import { box, cyl, mat, sceneGeo } from '../utils/GeoUtils.js';
import { R } from '../utils/Random.js';
import { ob } from '../city/objects.js';
import * as THREE from 'three';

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

// ブランコ
export const swingSeats = [];
export function buildSwingSet(position = [0, 0], o = {}) {
  const [cx, cz] = Array.isArray(position) ? [position[0] ?? 0, position[1] ?? 0] : [position.x ?? 0, position.z ?? 0];

  const {
    frameColor = 0xA9B2B8,
    chainColor = 0x6B7178,
    seatColor  = 0x7FCFDB,
    beamY = 2.7,
    beamLength = 4.8,
    legTilt = 0.39,
    legThickness = 0.11,
    chainLength = 1.9,
    chainHalfSpan = 0.26,
    seatOffsets = [-1.1, 1.1],
  } = o;

  const legX = beamLength / 2 - 0.1;
  const legLength = beamY / Math.cos(legTilt);
  const legSpread = (Math.sin(legTilt) * legLength) / 2;
  const footZ = legSpread * 2;

  box(beamLength, 0.12, 0.12, frameColor, cx, beamY, cz);

  for (const sx of [-legX, legX]) {
    for (const side of [1, -1]) {
      box(legThickness, legLength, legThickness, frameColor, cx + sx, beamY / 2, cz + side * legSpread, [-side * legTilt, 0, 0]);
      box(0.26, 0.05, 0.26, frameColor, cx + sx, 0.025, cz + side * footZ);
    }
    box(0.2, 0.2, 0.2, frameColor, cx + sx, beamY - 0.02, cz);
  }

  const chainGeo = new THREE.BoxGeometry(0.035, chainLength, 0.035);
  const seatGeo  = new THREE.BoxGeometry(0.64, 0.07, 0.28);
  const hangerGeo = new THREE.BoxGeometry(0.08, 0.08, 0.08);
  const chainMat = mat(chainColor);
  const seatMat  = mat(seatColor);

  const pivots = [];
  seatOffsets.forEach((sx, i) => {
    const pivot = new THREE.Group();
    pivot.position.set(cx + sx, beamY, cz);

    for (const dx of [-chainHalfSpan, chainHalfSpan]) {
      const hanger = new THREE.Mesh(hangerGeo, chainMat);
      hanger.position.set(dx, -0.02, 0);
      pivot.add(hanger);

      const chain = new THREE.Mesh(chainGeo, chainMat);
      chain.position.set(dx, -chainLength / 2, 0);
      pivot.add(chain);
    }

    const seat = new THREE.Mesh(seatGeo, seatMat);
    seat.position.y = -chainLength - 0.02;
    pivot.add(seat);

    pivot.userData.phase = i * Math.PI * 0.6;
    sceneGeo.add(pivot);
    swingSeats.push(pivot);
    pivots.push(pivot);
    ob(cx + sx, cz, 0.55);
  });

  ob(cx - legX, cz, 0.75);
  ob(cx + legX, cz, 0.75);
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