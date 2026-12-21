import { BC_TX } from '../../data/BROADCAST.js';
import { GAME } from '../../data/GAME.js';

export const EXCLUDED_STATES = ['leaving', 'event', 'chess', 'judged'];

export default class Minigame {
  static kind = '';

  /** @param {import('../Broadcast.js').default} host  */
  constructor(host) {
    /** @type {import('../Broadcast.js').default} */
    this.host = host;

    this.kind = new.target.kind;
    this.t = 0;
    this.ph = 0;
    this.t0 = GAME.updT;
    this.held = false;
    this.limit = 0;
    this.fails = [];
  }

  get text() {
    return BC_TX[this.kind];
  }

  show(title, body, num, now) {
    this.host.show(title, body, num, now);
  }

  end(ok, msg, suspicion, why) {
    this.host.end(ok, msg, suspicion, why);
  }

  markFail(npc) {
    if (!npc?.human || this.fails.includes(npc)) return;
    this.fails.push(npc);
  }

  /** @returns {Boolean} */
  shouldTick() {
    return false;
  }

  start() {}

  update() {}

  onResume() {}
}