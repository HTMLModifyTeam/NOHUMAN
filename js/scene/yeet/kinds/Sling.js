import * as THREE from 'three';
import { say } from '../../../../main.js';
import { ymesh } from '../../../utils/GeoUtils.js';
import { faceTo } from '../../../utils/utils.js';
import YeetKind from '../YeetKind.js';

export default class Sling extends YeetKind {
  make(Y) {
    const f = Y.dir;
    const p = { x: -f.z, z: f.x };
    Y.posts = [];
    for (const s of [-1, 1]) {
      const m = ymesh(Y, new THREE.CylinderGeometry(0.14, 0.18, 2.3, 10), 0x8A5A2B, Y.S.x + p.x * 1.1 * s, Y.gy + 1.15, Y.S.z + p.z * 1.1 * s);
      Y.posts.push(m);
    }
    Y.bands = [0, 1].map(() => ymesh(Y, new THREE.BoxGeometry(1, 0.08, 0.08), 0xE2231A, Y.S.x, Y.gy + 2.1, Y.S.z));
    Y.grow = [...Y.posts];
    Y.pull = 0;
  }

  spot(Y) {
    return { x: Y.S.x - Y.dir.x * 0.4, z: Y.S.z - Y.dir.z * 0.4 };
  }

  band(Y) {
    const f = Y.dir;
    const p = { x: -f.z, z: f.x };
    const cx = Y.S.x - f.x * Y.pull;
    const cz = Y.S.z - f.z * Y.pull;
    const cy = Y.gy + 1.7;
    Y.bands.forEach((b, j) => {
      const s = j ? 1 : -1;

      const tx = Y.S.x + p.x * 1.1 * s;
      const tz = Y.S.z + p.z * 1.1 * s;
      const ty = Y.gy + 2.25;
      const dx = tx - cx;
      const dy = ty - cy;
      const dz = tz - cz;
      const L = Math.hypot(dx, dy, dz);
      b.position.set((tx + cx) / 2, (ty + cy) / 2, (tz + cz) / 2);
      b.scale.set(L, 1, 1);
      b.rotation.set(0, Math.atan2(-dz, dx), Math.atan2(dy, Math.hypot(dx, dz)));
    });
  }

  set(Y, k) {
    this.band(Y);
    const f = Y.dir;
    Y.ry = Math.atan2(f.x, f.z);
    Y.rx = -Math.PI / 2 * k;
    Y.px = Y.S.x - f.x * (Y.pull - 0.75);
    Y.pz = Y.S.z - f.z * (Y.pull - 0.75);
    Y.py = Y.gy + 1.55 * k;
  }

  act(Y, dt, T) {
    const f = Y.dir;
    if (Y.tt < 1.2) {
      Y.pull = Math.min(1.8, Y.tt * 1.6);
      const g = Y.drag[0];
      if (g) {
        g.x = Y.S.x - f.x * (Y.pull + 1.1);
        g.z = Y.S.z - f.z * (Y.pull + 1.1);
        g.anim = 'leap';
        faceTo(g, Y.S.x, Y.S.z, 1);
      }
    } else Y.pull = Math.max(-0.6, Y.pull - dt * 30);
    this.band(Y);
    Y.px = Y.S.x - f.x * (Y.pull - 0.75);
    Y.pz = Y.S.z - f.z * (Y.pull - 0.75);
    Y.py = Y.gy + 1.55;
    if (Y.tt >= 1.2 && !Y.rel) {
      Y.rel = true;
      say(Y.drag[1] || Y.d, T.slingGo, 1.4);
      this.se('boing', Y);
      this.launch(Y, f.x * 19, 13, f.z * 19);
      return true;
    }
  }
}
