import { say } from '../../../../main.js';
import { faceTo } from '../../../utils/utils.js';
import YeetKind from '../YeetKind.js';

export default class Dou extends YeetKind {
  make(Y) {
    this.ring(Y, 0xFFD60A);
  }

  spot(Y) {
    return { x: Y.S.x, z: Y.S.z };
  }

  set(Y, k) {
    Y.ry = 0;
    Y.rx = -Math.PI / 2 * k;
    Y.px = Y.S.x;
    Y.pz = Y.S.z;
    Y.py = Y.gy + 0.3 + 1.2 * k;
    Y.crew.forEach((o, j) => {
      o.fixed = true;
      o.x = Y.S.x + (j % 2 ? 0.6 : -0.6);
      o.z = Y.S.z - 0.75 + (j < 2 ? -0.5 : 0.5);
      o.moving = 0;
      o.anim = 'leap';
      faceTo(o, Y.S.x, Y.S.z - 0.75, 1);
    });
  }

  act(Y, _dt, T) {
    const kk = Math.floor(Y.tt / 0.75);
    const f = (Y.tt % 0.75) / 0.75;
    if (kk !== Y.n && kk < 2) {
      Y.n = kk;
      Y.crew.forEach((o, j) => {
        if (j < 2) say(o, T.dou, 0.7);
      });
      this.se('boing', Y);
    }
    Y.py = Y.gy + 1.5 + Math.sin(f * Math.PI) * 1.4;
    Y.crew.forEach(o => {
      o.jump = Math.sin(f * Math.PI) * 0.12;
    });
    if (Y.tt >= 1.5) {
      say(Y.crew[0] || Y.d, T.douGo, 1.6);
      this.launch(Y, Y.dir.x * 8, 15, Y.dir.z * 8);
      return true;
    }
  }
}