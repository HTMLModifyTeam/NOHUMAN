import * as THREE from 'three';
import { say } from '../../../../main.js';
import { ymesh } from '../../../utils/GeoUtils.js';
import YeetKind from '../YeetKind.js';

export default class Catapult extends YeetKind {
  make(Y) {
    Y.board = ymesh(Y, new THREE.BoxGeometry(0.95, 0.12, 1.9), 0xE2231A, Y.S.x, Y.gy + 0.5, Y.S.z);
    Y.base = ymesh(Y, new THREE.BoxGeometry(0.5, 0.45, 0.6), 0x8A939A, Y.S.x, Y.gy + 0.22, Y.S.z);
    Y.grow = [Y.board, Y.base];
  }

  spot(Y) {
    return { x: Y.S.x, z: Y.S.z + 0.75 };
  }

  set(Y, k) {
    Y.ry = 0;
    Y.rx = -Math.PI / 2 * k;
    Y.py = Y.gy + 0.56 * k;
    Y.px = Y.S.x;
    Y.pz = Y.S.z + 0.75;
  }

  act(Y, _dt, T) {
    const k = Math.min(1, Y.tt / 0.45);
    Y.board.position.y = Y.gy + 0.5 - k * 0.25;
    Y.py = Y.board.position.y + 0.06;
    Y.sq = 1 - k * 0.35;
    if (Y.tt >= 0.45) {
      say(Y.drag[0] || Y.d, T.catGo, 1.4);
      this.se('boing', Y);
      Y.sq = 1;
      this.launch(Y, Y.dir.x * 4, 21, Y.dir.z * 4);
      return true;
    }
  }
}