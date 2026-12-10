import * as THREE from 'three';
import { locomote } from '../../../../main.js';
import { ymesh } from '../../../utils/GeoUtils.js';
import YeetKind from '../YeetKind.js';
import { faceTo } from '../../../utils/utils.js';

export default class Seesaw extends YeetKind {
  make(Y) {
    Y.board = ymesh(Y, new THREE.BoxGeometry(4.6, 0.12, 0.9), 0xE7C590, Y.S.x, Y.gy + 0.45, Y.S.z);
    Y.board.rotation.z = 0.32;
    Y.base = ymesh(Y, new THREE.BoxGeometry(0.5, 0.45, 0.6), 0x8A939A, Y.S.x, Y.gy + 0.22, Y.S.z);
    Y.grow = [Y.board, Y.base];
  }

  spot(Y) {
    return { x: Y.S.x - 2.0, z: Y.S.z };
  }

  set(Y, k) {
    Y.ry = -Math.PI / 2;
    Y.rx = -Math.PI / 2 * k;
    Y.py = Y.gy + 0.45 - Math.sin(0.32) * 2.0 + 0.08;
    Y.px = Y.S.x - 2.0;
    Y.pz = Y.S.z;
  }

  count(Y, dt) {
    const o = Y.crew[0];
    if (!o) return;
    const ex = Y.S.x + 2.0;
    if (Y.tt > 1.15) {
      const k = Math.min(1, (Y.tt - 1.15) / 0.85);
      o.fixed = true;
      o.moving = 0;
      o.x = ex + 1.4 - k * 1.4;
      o.z = Y.S.z;
      o.jump = Math.sin(k * Math.PI) * 2.4 + k * (0.45 + Math.sin(0.32) * 2.0);
      o.anim = 'leap';
    } else if (locomote(o, ex + 1.4, Y.S.z, 4.4, dt, 0.25)) faceTo(o, Y.S.x, Y.S.z, dt * 6);
  }

  act(Y, _dt, _T) {
    const ang = Math.max(-0.32, 0.32 - Y.tt * 8);
    Y.board.rotation.z = ang;
    Y.py = Y.gy + 0.45 - Math.sin(ang) * 2.0 + 0.08;
    const o = Y.crew[0];
    if (o) {
      o.x = Y.S.x + 2.0;
      o.jump = Math.max(0, 0.45 + Math.sin(ang) * 2.0);
      o.anim = 'stomp';
    }
    if (!Y.boomed) {
      Y.boomed = true;
      this.se('thud', Y);
      this.shake(Y, .4, .5);
    }
    if (Y.tt >= 0.1) {
      this.launch(Y, -1.5, 22, 0);
      return true;
    }
  }
}