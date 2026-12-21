import { guards, me, npcs } from '../../../main.js';
import City from '../../city/city.js';
import Minigame, { EXCLUDED_STATES } from './Minigame.js';

const IDLE_STATES = ['wander', 'idle'];

export default class AssemblyMinigame extends Minigame {
  static kind = 'assembly';

  start() {
    this.limit = 20;
    for (const d of npcs) {
      if (d.gone || EXCLUDED_STATES.includes(d.state)) continue;
      const spot = City.instance.randIn('park');
      Object.assign(d, {
        tx: spot.x,
        tz: spot.z,
        state: 'wander',
        stT: 0,
        wLimit: 90,
        bcGo: true
      });
    }
  }

  shouldTick() {
    return this.limit - this.t < 10;
  }

  update() {
    const B = this.text;
    const left = this.limit - this.t;
    const seconds = Math.max(0, Math.ceil(left));
    this.show(B.t, B.a(seconds), seconds);
    if (left > 0) return;

    const present = areaOf(me) === 'park';
    for (const d of npcs) {
      if (!d.bcGo) continue;
      if (d.human && areaOf(d) !== 'park') this.markFail(d);
      d.bcGo = false;
      if (IDLE_STATES.includes(d.state)) newTarget(d);
    }
    guards[0]?.say(B.here, 4);
    if (present) this.end(true, `${B.ok} ${B.here}`, -6);
    else this.end(false, B.why, 25, B.why);
  }
}