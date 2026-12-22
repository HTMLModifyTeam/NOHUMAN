import * as THREE from 'three';
import { setV } from '../../main.js';

export default class Camera extends THREE.PerspectiveCamera {
  #shakeTime = 0;
  #shakeAmount = 0;

  constructor() {
    super(70, 1, 0.2, 900);
    this.rotation.order = 'YXZ';
    this.free = 0;
  }

  aim(anchor, direction, distance, lookDrop = 0) {
    this.position.set(anchor.x + direction[0] * distance, anchor.y + direction[1] * distance, anchor.z + direction[2] * distance);
    this.up.set(0, 1, 0);
    this.lookAt(anchor.x, anchor.y - lookDrop, anchor.z);
    this.updateMatrixWorld();
  }

  screenBounds(points, scratch, origin = { x: 0, y: 0, z: 0 }) {
    const halfWidth = innerWidth / 2;
    const halfHeight = innerHeight / 2;
    let x0 = Infinity;
    let x1 = -Infinity;
    let y0 = Infinity;
    let y1 = -Infinity;

    for (const [dx, dy, dz] of points) {
      scratch.set(origin.x + dx, origin.y + dy, origin.z + dz).project(this.camera);
      const px = scratch.x * halfWidth;
      const py = scratch.y * halfHeight;
      if (px < x0) x0 = px;
      if (px > x1) x1 = px;
      if (py < y0) y0 = py;
      if (py > y1) y1 = py;
    }

    return { x0, x1, y0, y1 };
  }

  shake(amount, time) {
    this.#shakeAmount = amount;
    this.#shakeTime = time;
  }

  updateShake(dt) {
    if (this.#shakeTime > 0) {
      this.#shakeTime -= dt;
      const a = this.#shakeAmount * Math.min(1, this.#shakeTime / 1.6);
      this.position.x += (Math.random() - .5) * a;
      this.position.y += (Math.random() - .5) * a * .7;
      this.position.z += (Math.random() - .5) * a;
    }
  }

  update(dt) {
    this.updateShake(dt);
  }

  screenBounds(points, scratch, origin = { x: 0, y: 0, z: 0 }) {
    const halfWidth = innerWidth / 2;
    const halfHeight = innerHeight / 2;
    let x0 = Infinity;
    let x1 = -Infinity;
    let y0 = Infinity;
    let y1 = -Infinity;

    for (const [dx, dy, dz] of points) {
      scratch.set(origin.x + dx, origin.y + dy, origin.z + dz).project(this);
      const px = scratch.x * halfWidth;
      const py = scratch.y * halfHeight;
      if (px < x0) x0 = px;
      if (px > x1) x1 = px;
      if (py < y0) y0 = py;
      if (py > y1) y1 = py;
    }

    return { x0, x1, y0, y1 };
  }

  fit(S, look, dir, pts) {
    const L = {
      x: S.p.x + look[0],
      y: S.p.y + look[1],
      z: S.p.z + look[2]
    };
    const put = k => this.aim(L, dir.map(v => v / Math.hypot(...dir)), k);
  
    put(20);
    const { x0, x1, y0, y1 } = this.screenBounds(pts, setV, S.p);
    put(Math.min(90, Math.max(5, 20 * Math.max((x1 - x0) / (0.92 * innerWidth), (y1 - y0) / (0.9 * this.free * innerHeight)))));
  }

  onResize(size) {
    this.aspect = size;
    this.fov = this.aspect < 1 ? 82 : 70;
    this.updateProjectionMatrix();
  }
}