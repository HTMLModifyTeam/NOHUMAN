import * as THREE from 'three';
import { cyl, box, mat, sceneGeo } from '../utils/GeoUtils.js';
import { sceneSpr } from '../../main.js';

export const crowns = [];

// ================= Fountain Plaza / Open-air Café / Back Alley =================
export function hedge(x, z, w, d, h = 1.05, y0 = 0) {
  const mm = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mm);
  m.position.set(x, y0 + h / 2, z);
  sceneGeo.add(m);
  crowns.push({ m: mm, i: crowns.length });
  return m;
}

export function chair(x, z, ry) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = ry;
  const add = (w, h, d, c, px, py, pz) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c));
    m.position.set(px, py, pz);
    g.add(m);
  };
  add(0.46, 0.06, 0.44, 0xEEF1F3, 0, 0.47, 0);
  add(0.46, 0.5, 0.05, 0xEEF1F3, 0, 0.74, 0.2);
  for (const sx of [-0.2, 0.2]) for (const sz of [-0.18, 0.18]) add(0.04, 0.46, 0.04, 0x6B7178, sx, 0.23, sz);
  sceneGeo.add(g);
  ob(x, z, 0.32);
}

export function lamp(x, z) {
  cyl(0.06, 0.08, 3.6, 0xA9B2B8, x, 0, z, 8);
  box(0.5, 0.14, 0.5, 0x5D6A73, x, 3.66, z);
  box(0.4, 0.06, 0.4, 0xFFFFFF, x, 3.56, z);
  ob(x, z, 0.2);
}

export function plane(tex, w, h, x, y, z, ry) {
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    alphaTest: 0.1
  }));
  p.position.set(x, y, z);
  p.rotation.y = ry;
  sceneSpr.add(p);
  return p;
}

export function tree(x, z, s = 1) {
  cyl(0.11 * s, 0.13 * s, 1.7 * s, 0x9C948B, x, 0, z, 10);
  const m = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const c = new THREE.Mesh(new THREE.SphereGeometry(1.25 * s, 32, 20), m);
  c.position.set(x, 2.75 * s, z);
  sceneGeo.add(c);
  crowns.push({ m, i: crowns.length });
  if (Math.abs(x) < 22 && Math.abs(z) < 17) ob(x, z, 0.4);
}

// ベンチ
export function bench(x, z, ry) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = ry;
  const add = (w, h, d, c, px, py, pz) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c));
    m.position.set(px, py, pz);
    g.add(m);
  };
  add(1.9, 0.09, 0.5, 0xEEF1F3, 0, 0.48, 0);
  add(1.9, 0.5, 0.08, 0xEEF1F3, 0, 0.85, 0.24);
  add(0.1, 0.48, 0.45, 0x6B7178, -0.8, 0.24, 0);
  add(0.1, 0.48, 0.45, 0x6B7178, 0.8, 0.24, 0);
  sceneGeo.add(g);
  ob(x, z, 0.95);
}

export const obstacles = []; // {x,z,r}
export const ob = (x, z, r) => obstacles.push({ x, z, r });