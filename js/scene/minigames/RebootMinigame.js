import { me, npcs } from '../../../main.js';
import { pick, rnd } from '../../utils/Random.js';
import Minigame from './Minigame.js';

const COUNTDOWN = 5;
const DURATION = 11;
const MOVE_TOLERANCE = 0.35;

export default class RebootMinigame extends Minigame {
  static kind = 'reboot';

  constructor(host) {
    super(host);

    /** @type {import('../../objects/Characters/Character.js').default[]} */
    this.slip = [];

    /** @type {Boolean} */
    this.bad = false;

    this.mx = 0;
    this.mz = 0;
  }

  start() {
    this.slip = npcs.filter(d => d.human && !d.gone && rnd() < 0.5);
  }

  /**
   * @override
   * @returns {Boolean}
  */
  shouldTick() {
    return this.t < COUNTDOWN;
  }

  /** @override */
  update() {
    const B = this.text;
    if (this.ph === 0) {
      const count = Math.max(1, Math.ceil(COUNTDOWN - this.t));
      this.show(B.t, B.a(count), count);
      if (this.t >= COUNTDOWN) Object.assign(this, { ph: 1, mx: me.x, mz: me.z, bad: false });
      return;
    }

    const left = DURATION - this.t;
    this.show(B.t, B.run, Math.max(0, Math.ceil(left)), true);
    if (!this.bad && (Math.hypot(me.x - this.mx, me.z - this.mz) > MOVE_TOLERANCE || me.jump > 0.05)) {
      this.bad = true;
      note(me, 'run');
    }
    for (const d of this.slip) {
      if (d.gone || d.slipped || this.t <= 6.5 + rnd() * 3) continue;
      d.slipped = true;
      this.markFail(d);
      d.say(pick(B.slip), 2.4);
      this.host.note(d, 'scratch');
      d.anim = 'scratch';
    }
    if (left > 0) return;
    for (const d of this.slip) d.slipped = false;
    if (this.bad) this.end(false, B.why, 28, B.why);
    else this.end(true, B.ok, -6);
  }
}