import { me, npcs } from '../../../main.js';
import { pick, rnd } from '../../utils/Random.js';
import Minigame from './Minigame.js';

const WARMUP = 4;
const SWEEP_TIME = 11;
const BEAM_WIDTH = 1.6;

export default class ScanMinigame extends Minigame {
  static kind = 'scan';

  constructor(host) {
    super(host);
    this.x0 = -66;
    this.x1 = 66;
    this.bad = false;
  }

  start() {
    this.host.scanBeam.init();
    this.bad = false;
    for (const d of npcs) d.flinched = false;
  }

  /**
   * @override
   * @returns {Boolean}
  */
  shouldTick() {
    return this.t < WARMUP;
  }

  /** @override */
  update() {
    const B = this.text;
    if (this.t < WARMUP) {
      this.show(B.t, B.a, Math.max(1, Math.ceil(WARMUP - this.t)));
      return;
    }

    const progress = Math.min(1, (this.t - WARMUP) / SWEEP_TIME);
    const beamX = this.x0 + (this.x1 - this.x0) * progress;
    this.host.scanBeam.update(this, beamX);
    const inBeam = Math.abs(beamX - me.x) < BEAM_WIDTH;
    this.show(B.t, B.run, null, inBeam);
    if (inBeam && !this.bad && (me.mv > 0.15 || me.jump > 0.05)) {
      this.bad = true;
      note(me, 'run');
    }
    for (const d of npcs) {
      if (!d.human || d.gone || d.flinched || Math.abs(beamX - d.x) >= BEAM_WIDTH) continue;
      d.flinched = true;
      if (rnd() >= 0.55) continue;
      this.markFail(d);
      d.say(pick(B.flinch), 2.4);
      note(d, 'nervous');
      d.anim = 'scratch';
    }
    if (progress < 1) return;
    this.host.scanBeam.show(false);
    if (this.bad) this.end(false, B.why, 22, B.why);
    else this.end(true, B.ok, -5);
  }
}