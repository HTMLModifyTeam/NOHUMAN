import { guards, locomote, me, Music, npcs, store } from '../../main.js';
import City from '../city/city.js';
import { GAME } from '../data/GAME.js';
import { GRUDGE_TX } from '../data/GRUDGE.js';
import { distance } from '../utils/MathUtils.js';
import { pick } from '../utils/Random.js';

export default class Grudge {
  static KEY = 'grudge_v1';
  static APOLOGY_RE = /sorry|apolog|forgive me/i;
  static MAX_SAVED = 3;
  static MAX_LEVEL = 3;
  static GREET_SAY_AT = 1.2;
  static GREET_END = 7;
  static DEFAULT_WAIT = 35;
  static COME_LIMIT = 20;
  static COME_RADIUS = 2.8;
  static COME_SPEED = 1.6;
  static FOLLOW_RADIUS = 2.6;
  static FOLLOW_SPEED = 3.2;
  static FOLLOW_ACCEL = 2.0;
  static FOLLOW_FIRST_LINE = 5;
  static FOLLOW_LINE_GAP = 4.5;
  static FOLLOW_LINE_END = 14;
  static FOLLOW_END = 15;
  static GUARD_SPEED = 3.6;
  static GUARD_ACCEL = 1.4;
  static GUARD_LIMIT = 25;
  static JUDGE_DELAY = 2.6;
  static SMUG_SAY_AT = 3.6;
  static SMUG_END = 7;
  static SUSPICION_BASE = 30;
  static SUSPICION_PER_LEVEL = 15;
  static SUSPICION_CAP = 95;
  static FORGIVE_TRUST = 10;

  constructor(options = {}) {
    this.deps = options;
    this.current = null;
    this.phases = {
      greet: this.tickGreet,
      wait: this.tickWait,
      come: this.tickCome,
      follow: this.tickFollow,
      toGuard: this.tickToGuard,
      judge: this.tickJudge,
      smug: this.tickSmug
    };
    Object.keys(this.phases).forEach(name => {
      this.phases[name] = this.phases[name].bind(this);
    });
  }

  load() {
    try {
      const data = JSON.parse(store.get(Grudge.KEY) || '[]');
      return Array.isArray(data) ? data : [];
    } catch { return []; }
  }

  save(list) {
    try {
      store.set(Grudge.KEY, JSON.stringify(list.slice(-Grudge.MAX_SAVED)));
    } catch {}
  }

  add(npc) {
    const list = this.load();
    const previous = list.find(entry => entry.name === npc.name);
    const rest = list.filter(entry => entry.name !== npc.name);
    rest.push({
      name: npc.name,
      fam: npc.fam,
      lv: Math.min(Grudge.MAX_LEVEL, (previous ? previous.lv : 0) + 1),
      at: Date.now()
    });
    this.save(rest);
  }

  drop(name) {
    this.save(this.load().filter(entry => entry.name !== name));
  }

  settle(npc) {
    npc.state = 'idle';
    npc.wait = 2;
  }

  findSpawnCandidate(entry) {
    const nameTakenElsewhere = npc => npcs.some(other => other !== npc && other.name === entry.name && !other.gone);
    return npcs.filter(npc => !npc.human && !npc.rogue && !npc.follower && !npc.gone && npc.state !== 'guard' && npc.tag && npc.freeTalker && !(npc.name !== entry.name && nameTakenElsewhere(npc))).sort((a, b) => distance(a, me) - distance(b, me))[0];
  }

  placeNearPlayer(npc) {
    const heading = me.h || 0;
    const fx = -Math.sin(heading);
    const fz = -Math.cos(heading);
    const spot = City.instance.nearest({
      x: me.x + fx * 2.8 + 0.5,
      z: me.z + fz * 2.8
    });
    npc.x = spot.x;
    npc.z = spot.z;
    npc.gy = spot.y || 0;
    npc._citySafe = { x: spot.x, z: spot.z };
    npc._navPath = null;
  }

  init() {
    this.current = null;

    const list = this.load();
    if (!list.length) return;

    const entry = list[list.length - 1];
    const npc = this.findSpawnCandidate(entry);
    if (!npc) return;

    npc.setName(entry.name, entry.fam);
    npc.grudge = entry;
    this.placeNearPlayer(npc);
    npc.state = 'grudge';
    npc.moving = 0;
    npc.faceTo(me.x, me.z, 1);

    this.current = { d: npc, g: entry, ph: 'greet', t: 0 };
  }

  enter(phase) {
    this.current.ph = phase;
    this.current.t = 0;
  }

  tick(dt) {
    const state = this.current;
    if (!state || GAME.phase !== 'play') return;

    state.t += dt;
    if (state.d.gone || state.d.yeeting) {
      this.current = null;
      return;
    }

    const handler = this.phases[state.ph];
    if (handler) handler(state, dt);
  }

  tickGreet(state, dt) {
    const npc = state.d;
    npc.moving = 0;
    npc.faceTo(me.x, me.z, dt * 3);

    if (state.t > Grudge.GREET_SAY_AT && !state.said) {
      state.said = true;
      npc.say(GRUDGE_TX.welcome, 3.2);
    }
    if (state.t > Grudge.GREET_END) {
      this.enter('wait');
      this.settle(npc);
    }
  }

  tickWait(state) {
    if (state.t <= (state.waitFor ?? Grudge.DEFAULT_WAIT) || (this.deps.isPlayerBusy?.() ?? false)) return;
    this.enter('come');
    state.d.state = 'grudge';
    state.d.bubbleT = 0;
  }

  tickCome(state, dt) {
    const npc = state.d;
    const arrived = locomote(npc, me.x, me.z, Grudge.COME_RADIUS, dt, Grudge.COME_SPEED);
    if (!arrived && state.t <= Grudge.COME_LIMIT) return;

    npc.faceTo(me.x, me.z, 1);
    npc.moving = 0;
    npc.say(GRUDGE_TX.remember, 4.4);
    this.deps.toast?.(GRUDGE_TX.toast(npc.name), 4);
    this.deps.getMusic?.()?.se('rumor');
    this.enter('follow');
    state.nf = Grudge.FOLLOW_FIRST_LINE;
  }

  tickFollow(state, dt) {
    const npc = state.d;
    if (distance(npc, me) > Grudge.FOLLOW_RADIUS) {
      locomote(npc, me.x, me.z, Grudge.FOLLOW_SPEED, dt, Grudge.FOLLOW_ACCEL);
    } else {
      npc.moving = 0;
      npc.faceTo(me.x, me.z, dt * 4);
    }

    if (state.t > state.nf && state.t < Grudge.FOLLOW_LINE_END) {
      state.nf += Grudge.FOLLOW_LINE_GAP;
      npc.say(pick(GRUDGE_TX.follow), 2.4);
    }
    if (state.t > Grudge.FOLLOW_END) {
      this.enter('toGuard');
      state.gd = guards.slice().sort((a, b) => distance(a, npc) - distance(b, npc))[0];
    }
  }

  tickToGuard(state, dt) {
    const npc = state.d;
    const guard = state.gd;
    if (!guard) {
      state.ph = 'done';
      return;
    }

    const arrived = locomote(npc, guard.x, guard.z, Grudge.GUARD_SPEED, dt, Grudge.GUARD_ACCEL);
    if (!arrived && state.t <= Grudge.GUARD_LIMIT) return;

    npc.moving = 0;
    npc.faceTo(guard.x, guard.z, 1);
    const hours = 1 + Math.floor(Math.random() * 11);
    const minutes = 10 + Math.floor(Math.random() * 50);
    npc.say(GRUDGE_TX.report(hours, minutes, pick(GRUDGE_TX.acts)), 4.2);
    this.enter('judge');
  }

  tickJudge(state) {
    if (state.t <= Grudge.JUDGE_DELAY) return;

    const level = state.g.lv || 1;
    const suspicion = Math.min(Grudge.SUSPICION_CAP, Grudge.SUSPICION_BASE + Grudge.SUSPICION_PER_LEVEL * level);
    state.gd.say(GRUDGE_TX.guard, 3.4);
    Music.se('alarm', true);
    this.deps.addSus?.(suspicion, GRUDGE_TX.why, state.d);
    this.drop(state.g.name);
    this.enter('smug');
  }

  tickSmug(state) {
    const npc = state.d;
    if (state.t > Grudge.SMUG_SAY_AT && !state.sm) {
      state.sm = true;
      npc.faceTo(me.x, me.z, 1);
      npc.say(GRUDGE_TX.smug, 3);
    }
    if (state.t > Grudge.SMUG_END) {
      this.settle(npc);
      npc.grudge = null;
      this.current = null;
    }
  }

  apologize(npc, text) {
    const state = this.current;
    if (!state || state.d !== npc) return false;
    if (!Grudge.APOLOGY_RE.test(text)) return false;
    if (state.ph === 'judge' || state.ph === 'smug') return false;

    npc.say(GRUDGE_TX.forgive, 3.6);
    this.deps.trust?.(npc, Grudge.FORGIVE_TRUST);
    this.drop(state.g.name);
    npc.grudge = null;
    this.settle(npc);
    this.current = null;
    this.deps.getPlayLog?.()?.add('grudge', { forgiven: npc.name });
    return true;
  }
}