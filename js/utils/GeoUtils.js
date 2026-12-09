import * as THREE from 'three';

export const sceneGeo = new THREE.Scene();
export const shadowGeo = new THREE.CircleGeometry(0.36, 20).rotateX(-Math.PI / 2);

export function box(w, h, d, hex, x, y, z, rot) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(hex));
  m.position.set(x, y, z);
  if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
  sceneGeo.add(m);
  return m;
}

export function cyl(r0, r1, h, hex, x, y, z, seg = 14) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), mat(hex));
  m.position.set(x, y + h / 2, z);
  sceneGeo.add(m);
  return m;
}

export function ymesh(Y, geo, col, x, y, z) {
  const m = new THREE.Mesh(geo, mat(col));
  m.position.set(x, y, z);
  sceneGeo.add(m);
  Y.meshes.push(m);
  return m;
};

const mats = {};
export const mat = hex => mats[hex] || (mats[hex] = new THREE.MeshBasicMaterial({ color: hex }));