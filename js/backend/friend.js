import { store } from '../../main.js';
import { FRIEND_TX } from '../data/FRIEND.js';
import { $, dist2, faceTo } from '../../js/utils/utils.js';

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

  constructor(o) {
    this.run = Friend.freshRun();
    this.isCandidateForMemory = this.isCandidateForMemory.bind(this);

    Object.assign(this, {
      MANUAL: null,
      npcs: null,
      CITY: null,
      phase: '',
      sus: 0
    }, o);
  }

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

  text() {
    return FRIEND_TX[LANG] || FRIEND_TX.en;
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
    const spot = this.CITY.nearest(target);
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
    const questGiver = story.giver === npc && questsThisRun > 0;
    return trusted || questGiver;
  }

  remember() {
    if (this.MANUAL || this.run.saved) return;
    this.run.saved = true;

    const best = this.npcs.filter(this.isCandidateForMemory).sort((a, b) => (b.trust || 0) - (a.trust || 0))[0];
    if (!best) return;

    const why = story.giver === best && questsThisRun > 0 ? 'quest' : 'trust';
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
    const nameTakenElsewhere = npc => this.npcs.some(other => other !== npc && other.name === entry.name && !other.gone);

    return this.npcs.filter(npc =>
      !npc.human &&
      npc !== (G && G.d) &&
      !npc.rogue &&
      !npc.follower &&
      !npc.gone &&
      npc.state !== 'guard' &&
      npc.tag &&
      freeTalker(npc) &&
      !(npc.name !== entry.name && nameTakenElsewhere(npc))
    ).sort((a, b) => dist2(a, me) - dist2(b, me))[0];
  }

  init() {
    this.resetRun();

    const list = this.load();
    if (!list.length) return;

    const entry = list[list.length - 1];
    const npc = this.findSpawnCandidate(entry);
    if (!npc) return;

    const level = Math.max(1, Math.min(Friend.MAX_SAVED, entry.lv || 1));
    setName(npc, entry.name, entry.fam);
    npc.trust = Friend.TRUST_BY_LEVEL[level];
    npc.friendWhy = entry.why;
    refreshHearts(npc);

    this.place(npc, this.offsetFromPlayer(7, 2.5));
    npc.state = 'friend';
    npc.moving = 0;
    faceTo(npc, me.x, me.z, 1);

    this.run.idx = this.npcs.indexOf(npc);
    this.run.greetT = G ? Friend.GREET_DELAY_WITH_GUI : Friend.GREET_DELAY;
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
    const text = this.text();
    say(npc, text.hello, 3);

    setTimeout(() => {
      if (!npc.gone) say(npc, text[npc.friendWhy || 'trust'], 3.4);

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
    if (run.idx < 0 || run.greeted || this.phase !== 'play') return;

    const npc = this.npcs[run.idx];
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
    faceTo(npc, me.x, me.z, 1);
    this.speakGreeting(npc);
    run.greeted = true;
    playLog('friend', { k: 'hello', name: npc.name });
  }

  protect() {
    if (this.phase !== 'play' || this.run.protected) return false;

    const npc = this.npcs[this.run.idx];
    if (!npc || npc.gone) return false;

    this.run.protected = true;
    this.sus = Friend.PROTECT_SUSPICION;
    if (typeof arc !== 'undefined') arc.warn70 = true;
    npc.warnT = playT + Friend.PROTECT_WARN_SECONDS;
    $('bar').firstElementChild.style.width = `${Friend.PROTECT_SUSPICION}%`;

    const text = this.text();
    say(npc, text.save, 5);
    toast(text.toast(npc.name), 4);
    Music.se('rumor');
    playLog('friend', { k: 'save', name: npc.name });
    return true;
  }
}