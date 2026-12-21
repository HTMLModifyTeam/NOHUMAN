import { me, npcs } from '../../../main.js';
import City from '../../city/city.js';
import { R, pick, rnd } from '../../utils/Random.js';
import Minigame from './Minigame.js';

const INTRO = 3.5;
const DURATION = 24;

export default class RainMinigame extends Minigame {
  static kind = 'rain';

  constructor(host) {
    super(host);
    this.bad = false;
  }

  start() {
    this.host.rainFx.init();
    this.bad = false;
    for (const d of npcs) {
      if (!d.human || d.gone || d.state === 'leaving' || rnd() >= 0.6) continue;
      const spot = City.instance.randIn('cafe');
      Object.assign(d, {
        tx: spot.x,
        tz: spot.z,
        state: 'wander',
        stT: 0,
        wLimit: 30,
        runT: 7,
        wetT: R(0.5, 4)
      });
    }
  }

  onResume() {
    this.host.rainFx.mesh.visible = true;
  }

  update(dt) {
    const B = this.text;
    if (this.t < INTRO) this.show(B.t, B.a, null);
    else this.host.root.style.display = 'none';

    for (const d of npcs) {
      if (!(d.wetT > 0)) continue;
      d.wetT -= dt;
      if (d.wetT > 0) continue;
      this.markFail(d);
      d.say(pick(B.wet), 2.6);
      note(d, 'run');
      d.runT = 6;
    }
    if (this.t > 2 && !this.bad && me.run && me.mv > 0.5) {
      this.bad = true;
      note(me, 'run');
      addSus(15, B.why);
    }
    if (this.t <= DURATION) return;

    this.host.rainFx.show(false);
    for (const d of npcs) d.wetT = 0;
    this.host.playLog.add('bc', { kind: this.kind, ok: true, msg: B.ok });
    this.host.trySweep();
    if (!this.bad) addSus(-3);
    this.host.close();
  }
}