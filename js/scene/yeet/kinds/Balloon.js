import * as THREE from 'three';
import { say } from '../../../../main.js';
import { mat, sceneGeo } from '../../../utils/GeoUtils.js';
import YeetKind from '../YeetKind.js';

const BALLOON_COLORS = [0xE2231A, 0xFFD60A, 0x4ADE80, 0x3B82F6, 0xFF7AB6, 0xA855F7, 0xF97316, 0x22D3EE];

export default class Balloon extends YeetKind {
  make(Y) {
    Y.balls = [];
    Y.grow = [];
  }

  spot(Y) {
    return { x: Y.S.x, z: Y.S.z };
  }

  set(Y) {
    Y.ry = Math.atan2(-Y.dir.x, -Y.dir.z);
    Y.rx = 0;
    Y.px = Y.S.x;
    Y.pz = Y.S.z;
    Y.py = Y.gy;
  }

  tie(Y) {
    const i = Y.balls.length;
    if (i >= BALLOON_COLORS.length) return;
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.34, 14, 10), mat(BALLOON_COLORS[i]));
    b.scale.y = 1.15;
    sceneGeo.add(b);
    Y.meshes.push(b);
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 4), mat(0x555555));
    sceneGeo.add(s);
    Y.meshes.push(s);
    Y.balls.push({
      b,
      s,
      ox: Math.cos(i * 0.8) * 0.55 * (0.6 + (i % 3) * 0.25),
      oz: Math.sin(i * 0.8) * 0.55 * (0.6 + (i % 3) * 0.25),
      oy: 2.4 + (i % 4) * 0.28
    });
    this.se('tick', Y);
  }

  float(Y, t) {
    for (const B of Y.balls) {
      const bx = Y.px + B.ox + Math.sin(t * 2 + B.oy) * 0.06;
      const by = Y.py + B.oy;
      const bz = Y.pz + B.oz;

      B.b.position.set(bx, by, bz);
      const cx = Y.px;
      const cy = Y.py + 1.25;
      const cz = Y.pz;

      const dx = bx - cx;
      const dy = by - 0.3 - cy;
      const dz = bz - cz;

      const L = Math.hypot(dx, dy, dz);
      B.s.position.set((bx + cx) / 2, (by - 0.3 + cy) / 2, (bz + cz) / 2);
      B.s.scale.set(1, L, 1);
      B.s.lookAt(bx, by - 0.3, bz);
      B.s.rotateX(Math.PI / 2);
    }
  }

  act(Y, _dt, T) {
    if (!Y.saidGo) {
      Y.saidGo = true;
      Y.crew.forEach((o, j) => {
        if (j < 2) say(o, T.balloonGo, 1.6);
      });
    }
    Y.float = true;
    this.launch(Y, Y.dir.x * 0.6, 0.6, Y.dir.z * 0.6);
    return true;
  }
}
