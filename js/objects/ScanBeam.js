import * as THREE from 'three';
import { sceneSpr } from '../../main.js';

export default class ScaneBeam {
  constructor() {
    this.mesh = null;
  }

  get visible() {
    return !!this.mesh && this.mesh.visible;
  }

  init() {
    if (this.mesh) return;
    this.mesh = makeScanBeam();
  }

  make() {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(140, 9), new THREE.MeshBasicMaterial({
      color: 0xe0392b,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      side: THREE.DoubleSide
    }));
    m.rotation.y = Math.PI / 2;
    m.position.y = 4.5;
    m.visible = false;
    sceneSpr.add(m);
    return m;
  }

  show(shown) {
    if (!this.mesh) return;
    this.mesh.visible = shown;
  }

  update(t, x) {
    if (!this.mesh) return;
    this.mesh.visible = true;
    this.mesh.position.x = x;
    this.mesh.material.opacity = 0.26 + Math.sin(t * 12) * 0.06;
  }
}