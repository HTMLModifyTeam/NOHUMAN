import { npcs } from '../../../main.js';
import { rnd } from '../../utils/Random.js';
import Minigame from './Minigame.js';

const TURNABLE_STATES = ['wander', 'idle'];

export default class FaceMinigame extends Minigame {
  static kind = 'face';

  start() {
    this.limit = 8;
  }

  shouldTick() {
    return true;
  }

  update(dt) {
    const B = this.text;
    const left = this.limit - this.t;
    this.show(B.t, `${B.a}\n${B.hint}`, Math.max(0, Math.ceil(left)));
    for (const d of npcs) {
      if (d.gone || !TURNABLE_STATES.includes(d.state)) continue;
      if (d.human && (d.faceOff ??= rnd() < 0.3)) {
        if (left < 1) this.markFail(d);
        continue;
      }
      d.moving = 0;
      d.h += clamp(angDiff(0, d.h), -3 * dt, 3 * dt);
    }
    if (left > 0) return;
    for (const d of npcs) d.faceOff = undefined;
    if (this.ph) return;
    this.ph = 1;
    if (Math.abs(angDiff(yaw, 0)) < 0.6) this.end(true, B.ok, -5);
    else this.end(false, B.why, 12, B.why);
  }
}