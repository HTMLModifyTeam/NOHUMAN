import { say } from '../../../../main.js';
import YeetKind from '../YeetKind.js';
import { faceTo } from '../../../utils/utils.js';

export default class Hammer extends YeetKind {
  make(Y) {
    this.ring(Y, 0xE2231A);
  }

  spot(Y) {
    return { x: Y.S.x + 0.55, z: Y.S.z };
  }

  set(Y, k) {
    Y.ry = Math.PI / 2;
    Y.rx = -Math.PI / 2 * k;
    Y.py = Y.gy;
    Y.px = Y.S.x + 0.55;
    Y.pz = Y.S.z;
    const g = Y.drag[0];
    if (g) {
      g.x = Y.S.x;
      g.z = Y.S.z;
      g.anim = 'leap';
      faceTo(g, Y.px, Y.pz, 1);
    }
  }

  act(Y, dt, T) {
    const g = Y.drag[0];
    Y.w = Math.min(16, (Y.w || 3) + dt * 8.5);
    Y.th = (Y.th == null ? 0 : Y.th) + Y.w * dt;
    if (g) {
      g.x = Y.S.x;
      g.z = Y.S.z;
      g.anim = 'leap';
      g.h = Math.atan2(-Math.cos(Y.th), -Math.sin(Y.th));
    }
    Y.px = Y.S.x + Math.cos(Y.th) * 0.55;
    Y.pz = Y.S.z + Math.sin(Y.th) * 0.55;
    Y.py = Y.gy + 0.9 + Math.min(1, Y.tt) * 0.5;
    Y.ry = Math.atan2(-Math.cos(Y.th), -Math.sin(Y.th));
    Y.rx = -Math.PI / 2 + 0.25;
    if (Math.floor(Y.th / (Math.PI * 2)) !== Y.lap) {
      Y.lap = Math.floor(Y.th / (Math.PI * 2));
      this.se('whoosh', Y);
    }
    if (Y.tt > 1.8) {
      if (g) {
        say(g, T.hammerGo, 1.6);
        g.anim = 'throw';
      }
      this.launch(Y, -Math.sin(Y.th) * 14, 11, Math.cos(Y.th) * 14);
      return true;
    }
  }
}