import { locomote, me, Music, npcs, store } from '../../main.js';
import City from '../city/city.js';
import { FRIEND_TX } from '../data/FRIEND.js';
import { CONFIG, GAME } from '../data/GAME.js';
import { distance } from '../utils/MathUtils.js';
import { $ } from '../utils/utils.js';

const FRIEND_KEY = 'nha_friend_v1';

export default class Friend {
  static MAX_SAVED = 3;
  static TRUST_BY_LEVEL = [0, 20, 28, 35];
  static TRUST_TO_REMEMBER = 35;
  static GREET_DELAY = 3;
  static GREET_DELAY_WITH_GUI = 8;
  static ARRIVE_RADIUS = 2.8;
  static ARRIVE_SPEED = 1.8;
  static STUCK_LIMIT = 1.2;
  static COME_LIMIT = 10;
  static PROTECT_SUSPICION = 70;
  static PROTECT_WARN_SECONDS = 90;

  constructor(options = {}) {
    this.run = Friend.freshRun();
    this.isCandidateForMemory = this.isCandidateForMemory.bind(this);
    this.career = options.career;
    this.grudge = options.grudge;
    this.playLog = options.playLog;
    this.deps = options;
  }

  get story() { return this.deps.getStory?.() || {}; }

  static freshRun() {
    return {
      idx: -1,
      saved: false,
      greeted: false,
      protected: false,
      greetT: null,
      comeT: 0,
      stuckT: 0
    };
  }

  resetRun() {
    Object.assign(this.run, Friend.freshRun());
    return this.run;
  }

  load() {
    try {
      const data = JSON.parse(store.get(FRIEND_KEY));
      return Array.isArray(data) ? data : [];
    } catch { return []; }
  }

  save(list) {
    if (list.length > Friend.MAX_SAVED) list.splice(0, list.length - Friend.MAX_SAVED);
    try {
      store.set(FRIEND_KEY, JSON.stringify(list));
    } catch { }
    return list;
  }

  drop(name) {
    this.save(this.load().filter(entry => entry.name !== name));
  }

  state() {
    const { idx, protected: isProtected } = this.run;
    if (idx < 0) return 'none';
    return isProtected ? 'saved' : 'here';
  }

  offsetFromPlayer(forward, side = 0) {
    const heading = me.h || 0;
    const fx = -Math.sin(heading);
    const fz = -Math.cos(heading);
    return {
      x: me.x + fx * forward - fz * side,
      z: me.z + fz * forward + fx * side
    };
  }

  place(npc, target) {
    const spot = City.instance.nearest(target);
    npc.x = spot.x;
    npc.z = spot.z;
    npc.gy = spot.y || 0;
    npc._citySafe = { x: spot.x, z: spot.z };
    npc._navPath = null;
  }

  isCandidateForMemory(npc) {
    if (npc.human || npc.rogue || npc.follower || npc.gone) return false;
    if (npc.state === 'guard') return false;
    const trusted = (npc.trust || 0) >= Friend.TRUST_TO_REMEMBER;
    const questGiver = this.story.giver === npc && (this.career.questsThisRun || 0) > 0;
    return trusted || questGiver;
  }

  remember() {
    if (CONFIG.MANUAL || this.run.saved) return;
    this.run.saved = true;

    const best = npcs.filter(this.isCandidateForMemory).sort((a, b) => (b.trust || 0) - (a.trust || 0))[0];
    if (!best) return;

    const why = this.story.giver === best && (this.career.questsThisRun || 0) > 0 ? 'quest' : 'trust';
    const list = this.load();
    const existing = list.find(entry => entry.name === best.name);

    if (existing) {
      existing.lv = Math.min(Friend.MAX_SAVED, (existing.lv || 1) + 1);
      existing.at = Date.now();
      existing.why = why;
    } else list.push({ name: best.name, fam: best.fam, lv: 1, why, at: Date.now() });
    this.save(list);
  }

  findSpawnCandidate(entry) {
    const nameTakenElsewhere = npc => npcs.some(other => other !== npc && other.name === entry.name && !other.gone);
    return npcs.filter(npc => !npc.isAvailable && !npc.rogue && !npc.follower && npc.state !== 'guard' && npc.tag && npc.freeTalker && !(npc.name !== entry.name && nameTakenElsewhere(npc))).sort((a, b) => distance(a, me) - distance(b, me))[0];
  }

  init() {
    this.resetRun();

    const list = this.load();
    if (!list.length) return;

    const entry = list[list.length - 1];
    const npc = this.findSpawnCandidate(entry);
    if (!npc) return;

    const level = clamp(entry.lv || 1, 1, Friend.MAX_SAVED);
    npc.setName(entry.name, entry.fam);
    npc.trust = Friend.TRUST_BY_LEVEL[level];
    npc.friendWhy = entry.why;
    npc.refreshHearts();

    this.place(npc, this.offsetFromPlayer(7, 2.5));
    npc.state = 'friend';
    npc.moving = 0;
    npc.faceTo(me.x, me.z, 1);

    this.run.idx = npcs.indexOf(npc);
    this.run.greetT = this.grudge ? Friend.GREET_DELAY : Friend.GREET_DELAY_WITH_GUI;
  }

  beginApproach(npc) {
    npc.state = 'friend';
    npc.bubbleT = 0;
    this.run.comeT = 0;
    this.place(npc, this.offsetFromPlayer(-6, -2));
    npc._navLast = null;
  }

  teleportCloser(npc) {
    const target = this.offsetFromPlayer(2.6);
    target.x += 0.6;
    this.place(npc, target);
  }

  speakGreeting(npc) {
    npc.say(FRIEND_TX.hello, 3);

    setTimeout(() => {
      if (!npc.gone) npc.say(FRIEND_TX[npc.friendWhy || 'trust'], 3.4);

      setTimeout(() => {
        if (npc.state === 'friend') {
          npc.state = 'idle';
          npc.wait = 2;
        }
      }, 3600);
    }, 3100);
  }

  tick(dt) {
    const run = this.run;
    if (run.idx < 0 || run.greeted || GAME.phase !== 'play') return;

    const npc = npcs[run.idx];
    if (!npc || npc.gone) {
      run.greeted = true;
      return;
    }

    if (run.greetT > 0) {
      run.greetT -= dt;
      if (run.greetT <= 0) this.beginApproach(npc);
      return;
    }

    run.comeT += dt;
    const before = { x: npc.x, z: npc.z };
    const arrived = locomote(npc, me.x, me.z, Friend.ARRIVE_RADIUS, dt, Friend.ARRIVE_SPEED);
    const didNotMove = Math.hypot(npc.x - before.x, npc.z - before.z) < 0.001;
    run.stuckT = didNotMove && !arrived ? run.stuckT + dt : 0;

    if (!arrived) {
      if (run.stuckT <= Friend.STUCK_LIMIT && run.comeT <= Friend.COME_LIMIT) return;
      this.teleportCloser(npc);
    }

    npc.moving = 0;
    npc.faceTo(me.x, me.z, 1);
    this.speakGreeting(npc);
    run.greeted = true;
    this.playLog.add('friend', { k: 'hello', name: npc.name });
  }

  protect() {
    if (GAME.phase !== 'play' || this.run.protected) return false;

    const npc = npcs[this.run.idx];
    if (!npc || npc.gone) return false;

    this.run.protected = true;
    GAME.sus = Friend.PROTECT_SUSPICION;
    const arcState = this.deps.getArc?.();
    if (arcState) arcState.warn70 = true;
    npc.warnT = GAME.playT + Friend.PROTECT_WARN_SECONDS;
    $('bar').firstElementChild.style.width = `${Friend.PROTECT_SUSPICION}%`;

    npc.say(FRIEND_TX.save, 5);
    this.deps.toast?.(FRIEND_TX.toast(npc.name), 4);
    Music.se('rumor');
    this.playLog.add('friend', { k: 'save', name: npc.name });
    return true;
  }
}