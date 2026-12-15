import * as THREE from 'three';
import { camera, guards, isOpenAtLevel, locomote, me, Music, npcs, ofx, refreshHC, sceneSpr, starPop, newTarget } from '../../../main.js';
import { GUARD_POST } from '../../data/data.js';
import { GRUDGE_TX } from '../../data/GRUDGE.js';
import { JEER_TX, YEET_KINDS, YEET_SHOW_TX, YEET_TX } from '../../data/YEET.js';
import { textTex } from '../../utils/CanvasUtils.js';
import { pick, pickItem, R } from '../../utils/Random.js';
import { clamp, distance } from '../../utils/MathUtils.js';
import { Balloon, Box, Cannon, Catapult, Dou, Fan, Golf, Hammer, Rocket, Seesaw, Sling, Tramp, Trash, Ufo } from './kinds/Kinds.js';
import City from '../../city/city.js';

class Yeet {
  /**
   * 
   * @param {import("../../objects/Characters/Character.js").default} d 
   * @param {*} kind 
   * @param {*} station 
   * @param {function()} onDone 
   */
  constructor(d, kind, station, onDone) {
    const len = Math.hypot(station.x, station.z);
    this.d = d;
    this.kind = kind;

    /** @type {Function} */
    this.onDone = onDone;

    this.gy = d.gy || 0;
    this.S = station;
    this.dir = len > 3 ? { x: station.x / len, z: station.z / len } : { x: 0, z: 1 };

    this.st = 'grab';
    this.t = 0;
    this.tt = 0;
    this.ph = 0;

    this.x = d.x;
    this.z = d.z;

    this.px = d.x;
    this.py = this.gy;
    this.pz = d.z;
    this.rx = 0;
    this.ry = d.h;
    this.sq = 1;
    this.spin = 0;

    this.crew = [];
    this.meshes = [];
    this.drag = [];
    this.grow = [];
  }

  next(state) {
    this.st = state;
    this.tt = 0;
  }
}

export default class YeetShow {
  constructor() {
    this.yeets = [];
    this.force = null;
    this.puffTex = null;
    this.kinds = {
      dou: new Dou(this),
      hammer: new Hammer(this),
      catapult: new Catapult(this),
      seesaw: new Seesaw(this),
      cannon: new Cannon(this),
      sling: new Sling(this),
      balloon: new Balloon(this),
      tramp: new Tramp(this),
      rocket: new Rocket(this),
      ufo: new Ufo(this),
      golf: new Golf(this),
      trash: new Trash(this),
      box: new Box(this),
      fan: new Fan(this)
    };
  }

  puff(Y, x, y, z, s = 1, color = 0xdddddd) {
    this.puffTex ||= textTex(96, 96, g => {
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(48, 48, 40, 0, 7);
      g.fill();
      g.lineWidth = 6;
      g.strokeStyle = '#111';
      g.stroke();
    });
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.puffTex,
      transparent: true,
      color
    }));
    sp.position.set(x, y, z);
    sp.scale.setScalar(0.3 * s);
    sceneSpr.add(sp);
    (Y.puffs ||= []).push({ sp, t: 0, s, vy: R(0.4, 1.2) });
  }

  removePuff(puff) {
    sceneSpr.remove(puff.sp);
    puff.sp.material.dispose();
  }

  updatePuffs(Y, dt) {
    if (!Y.puffs) return;
    for (let j = Y.puffs.length - 1; j >= 0; j--) {
      const P = Y.puffs[j];
      P.t += dt;
      P.sp.position.y += P.vy * dt;
      P.sp.scale.setScalar((0.3 + P.t * 1.6) * P.s);
      P.sp.material.opacity = Math.max(0, 1 - P.t / 1.1);
      if (P.t > 1.1) {
        this.removePuff(P);
        Y.puffs.splice(j, 1);
      }
    }
  }

  /**
   * @param {import("../../objects/Characters/Character.js").default} actor 
   * @param {import("../../objects/Characters/Character.js").default} target 
   * @param {number} radius 
   */
  teleportNear(actor, target, radius) {
    const a = R(0, 6.28);
    const p = City.instance.nearest({
      x: target.x + Math.cos(a) * radius,
      z: target.z + Math.sin(a) * radius
    });
    actor.x = p.x;
    actor.z = p.z;
    actor.gy = p.y || 0;
    actor._citySafe = { x: p.x, z: p.z };
    actor._navPath = null;
  }

  recruitCrew(d, count, far = 9) {
    const busy = ['leaving', 'event', 'chess'];
    return npcs
      .filter(o => o !== d && !o.gone && !o.human && !o.rogue && !o.yeeting && !busy.includes(o.state))
      .sort((a, b) => distance(a, d) - distance(b, d))
      .slice(0, count)
      .map(o => {
        if (distance(o, d) > far) this.teleportNear(o, d, 4);
        o.yeeting = true;
        o.state = 'fxM';
        o.anim = null;
        o.fixed = false;
        return o;
      });
  }

  recruitGuard(d) {
    const g = guards.find(o => o.state === 'guard');
    if (!g) return null;
    g.state = 'fxG';
    g.watchP = null;
    g.fixed = false;
    g.anim = null;
    if (Math.hypot(g.x - d.x, g.z - d.z) > 7) this.teleportNear(g, d, 3.5);
    return g;
  }

  findStation(d, kind) {
    const gy = d.gy || 0;
    const base = Math.hypot(d.x, d.z) > 3 ? Math.atan2(-d.x, -d.z) : 0;
    const open = (x, z) => isOpenAtLevel(x, z, gy);
    const hasRoom = (x, z) => kind === 'seesaw' ? open(x - 2.3, z) && open(x + 2.3, z) && open(x + 3.5, z) : open(x + 1.8, z) && open(x - 1.8, z) && open(x, z + 1.8) && open(x, z - 1.8);
    for (const r of [6.4, 5.4, 4.4, 3.4, 2.4]) {
      for (let k = 0; k < 12; k++) {
        const a = base + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * Math.PI / 6;
        const x = d.x + Math.sin(a) * r;
        const z = d.z + Math.cos(a) * r;
        if (open(x, z) && hasRoom(x, z) && City.instance.lineClear({ x: d.x, z: d.z, gy }, { x, z, gy })) return { x, z };
      }
    }
    return { x: d.x, z: d.z };
  }

  start(d, kind, onDone) {
    kind ||= this.force || pick(YEET_KINDS);
    if (!Object.hasOwn(this.kinds, kind)) kind = 'dou';
    const Y = new Yeet(d, kind, this.findStation(d, kind), onDone);
    Object.assign(d, {
      yeeting: true,
      state: 'leaving',
      escorted: true,
      moving: 0,
      mv: 0,
      anim: 'nervous',
      fixed: true,
      run: false,
      convBusy: null,
      mate: null
    });

    for (let k = 0; k < 2; k++) {
      const g = this.recruitGuard(d);
      if (g) Y.drag.push(g);
    }
    Y.crew = this.recruitCrew(d, 4, 14);
    while (Y.drag.length < 2 && Y.crew.length) Y.drag.push(Y.crew.pop());
    if (kind === 'dou' && Y.crew.length < 4) Y.crew.push(...this.recruitCrew(d, 4 - Y.crew.length, 14));
    this.kinds[kind].make(Y);
    for (const o of [d, ...Y.drag, ...Y.crew]) {
      if (!o?.bubble) continue;
      o.bubble.material.depthTest = false;
      o.bubble.renderOrder = 40;
      if (o === d && o.tag) {
        o.tag.material.depthTest = false;
        o.tag.renderOrder = 39;
      }
    }
    for (const m of Y.grow) m.scale.multiplyScalar(0.01);
    d.say(pick(YEET_SHOW_TX.grab), 1.8);
    this.se('alarm', Y);
    for (const o of npcs) {
      if (o !== d && !o.gone && !o.yeeting && o.state !== 'event' && distance(o, d) < 9 && Math.random() < 0.4) o.say(pickItem(JEER_TX, 'jeer'), 2.4);
    }
    this.yeets.push(Y);
    refreshHC();
    return Y;
  }

  launch(Y, vx, vy, vz) {
    if (Y.d === me) Music.out();
    Object.assign(Y, { st: 'fly', ph: 9, ft: 0, vx, vy, vz, fx: Y.px, fy: Y.py, fz: Y.pz });
    Y.d.say(pick(YEET_TX.fly), 2.4);
    if (!Y.float) this.se('whoosh', Y);
    this.caption(Y, 'go');
    Y.crew.forEach((o, i) => {
      o.anim = 'cheer';
      o.jump = 0;
      if (i < 2) o.say(pick(YEET_TX.cheer), 2.2);
    });
  }

  se(name, Y) {
    if (Y.d === me || distance(Y.d, me) < 30) Music.se(name, Y.d === me);
  }

  caption(Y, key, n) {
    if (!pip || pip.d !== Y.d || arc.battle) return;
    const T = YEET_SHOW_TX;
    const { nm } = pip;
    const cap = key === 'drag' ? T.capDrag(nm) : key === 'plea' ? T.capPlea(nm) : key === 'count' ? T.capCount(nm, n) : T.capGo(nm);
    pip.cap = cap;
    pip.dur = Math.max(pip.dur, pip.t + 8);
    screensLiveText(cap);
  }

  hold(Y, dt, h, walking) {
    const sx = Math.cos(h);
    const sz = -Math.sin(h);
    Y.drag.forEach((g, k) => {
      const s = k ? 1 : -1;
      g.fixed = true;
      g.x = Y.px + sx * 0.62 * s;
      g.z = Y.pz + sz * 0.62 * s;
      g.gy = Y.gy;
      g.h = h;
      g.anim = walking ? null : 'leap';
      g.moving = walking ? 1 : 0;
      g.mv = walking ? 1 : 0;
      if (walking) g.ph += dt * 7;
    });
  }

  gatherCrew(Y, dt) {
    const C = Y.S;
    Y.crew.forEach((o, k) => {
      if (Y.kind === 'dou') {
        if (locomote(o, C.x + (k % 2 ? 0.7 : -0.7), C.z - 0.75 + (k < 2 ? -0.55 : 0.55), 3.6, dt, 0.3)) o.faceTo(C.x, C.z - 0.75, dt * 6);
        return;
      }
      const a = Math.PI * (0.2 + 0.6 * k / Math.max(1, Y.crew.length - 1)) + Math.atan2(C.x - Y.x, C.z - Y.z);
      if (locomote(o, C.x + Math.sin(a) * 3.3, C.z + Math.cos(a) * 3.3, 3.6, dt, 0.4)) o.faceTo(C.x, C.z, dt * 5);
    });
  }

  update(dt) {
    for (let i = this.yeets.length - 1; i >= 0; i--) {
      const Y = this.yeets[i];
      const K = this.kinds[Y.kind];
      Y.t += dt;
      Y.tt += dt;
      for (const o of Y.crew) o.mv += (o.moving - o.mv) * Math.min(1, dt * 10);
      this.updatePuffs(Y, dt);
      switch (Y.st) {
        case 'grab':
          this.updateGrab(Y, dt);
          break;
        case 'drag':
          this.updateDrag(Y, K, dt);
          break;
        case 'set':
          this.updateSet(Y, K, dt);
          break;
        case 'plea':
          this.updatePlea(Y, K, dt);
          break;
        case 'count':
          this.updateCount(Y, K, dt);
          break;
        case 'act':
          K.float(Y, Y.t);
          K.act(Y, dt, YEET_TX);
          break;
        case 'fly':
          if (this.updateFlight(Y, K, dt)) {
            this.end(Y);
            this.yeets.splice(i, 1);
          }
          break;
      }
    }
  }

  updateGrab(Y, dt) {
    const C = Y.S;
    Y.px = Y.x;
    Y.pz = Y.z;
    Y.py = Y.gy;
    Y.rx = 0;
    Y.ry = Math.atan2(-(C.x - Y.x), -(C.z - Y.z));
    Y.d.anim = 'nervous';
    const sx = Math.cos(Y.ry);
    const sz = -Math.sin(Y.ry);
    let arrived = true;
    Y.drag.forEach((g, k) => {
      const s = k ? 1 : -1;
      if (!locomote(g, Y.x + sx * 0.62 * s, Y.z + sz * 0.62 * s, 6.4, dt, 0.25)) arrived = false;
      g.mv += (g.moving - g.mv) * Math.min(1, dt * 10);
    });
    this.gatherCrew(Y, dt);
    if ((arrived && Y.tt > 0.9) || Y.tt > 1.4) {
      Y.next('drag');
      Y.d.say(pick(YEET_SHOW_TX.drag), 2.2);
      this.caption(Y, 'drag');
    }
  }

  updateDrag(Y, K, dt) {
    const target = K.spot(Y);
    const dx = target.x - Y.px;
    const dz = target.z - Y.pz;
    const distance = Math.hypot(dx, dz);
    const step = 2.0 * dt;
    if (distance > step) {
      Y.px += dx / distance * step;
      Y.pz += dz / distance * step;
      Y.ry = Math.atan2(-dx, -dz);
    }
    Y.py = Y.gy - 0.05;
    Y.rx = 0.5 + Math.sin(Y.t * 14) * 0.05;
    Y.d.anim = 'nervous';
    if (Y.tt > 1.6 && !Y.said2) {
      Y.said2 = true;
      Y.d.say(pick(YEET_SHOW_TX.drag), 1.8);
    }
    this.hold(Y, dt, Y.ry, true);
    const grown = Math.max(0.01, Math.min(1, Y.tt / 0.8));
    for (const m of Y.grow) m.scale.setScalar(grown);
    this.gatherCrew(Y, dt);
    if (distance <= step || Y.tt > 3.6) {
      Y.px = target.x;
      Y.pz = target.z;
      for (const m of Y.grow) m.scale.setScalar(1);
      Y.next('set');
    }
  }

  updateSet(Y, K, dt) {
    const C = Y.S;
    Y.d.anim = 'nervous';
    K.set(Y, Math.min(1, Y.tt / 0.45));
    K.float(Y, Y.t);
    const px = -Y.dir.z;
    const pz = Y.dir.x;
    Y.drag.forEach((g, j) => {
      if ((Y.kind === 'hammer' || Y.kind === 'golf') && j === 0) return;
      const s = j ? 1 : -1;
      g.x = C.x - Y.dir.x * 1.9 + px * 1.1 * s;
      g.z = C.z - Y.dir.z * 1.9 + pz * 1.1 * s;
      g.moving = 0;
      g.anim = null;
      g.faceTo(C.x, C.z, 1);
    });
    if (Y.kind !== 'dou') this.gatherCrew(Y, dt);
    if (Y.kind === 'balloon' && Y.tt > 0.3 && Y.balls.length < Math.floor((Y.tt - 0.3) / 0.15) + 1) K.tie(Y);
    if (Y.tt >= 0.5 && !Y.belted) {
      Y.belted = true;
      this.se('tick', Y);
      Y.d.say(YEET_SHOW_TX.belt, 1.6);
    }
    if (Y.tt > 1.4) {
      Y.next('plea');
      this.caption(Y, 'plea');
      Y.pl = -1;
    }
  }

  pleaLine(Y, n) {
    if (n % 2 !== 0) return pickItem(YEET_SHOW_TX.deny, 'deny');
    if (Y.d === me) return pickItem(GRUDGE_TX.mePlea, 'mp');
    if (Y.d.framedYeet) return GRUDGE_TX.plea[n === 0 ? 0 : 1];
    return pickItem(YEET_SHOW_TX.plea, 'plea');
  }

  updatePlea(Y, K, dt) {
    const C = Y.S;
    K.set(Y, 1);
    Y.d.anim = 'nervous';
    K.float(Y, Y.t);
    if (Y.kind === 'sling') K.band(Y);
    const n = Math.floor(Y.tt / 0.95);
    if (n !== Y.pl && n < 4) {
      Y.pl = n;
      const speakers = [Y.d, Y.drag[0] || Y.crew[0], Y.d, Y.crew[1] || Y.crew[0] || Y.drag[1]];
      const who = speakers[n];
      if (who) who.say(this.pleaLine(Y, n), 1.6);
    }
    if (Y.kind !== 'dou') {
      Y.crew.forEach(o => {
        o.faceTo(C.x, C.z, dt * 5);
        o.anim = null;
      });
    }
    if (Y.d === me && Y.tt >= 3.8 && !Y.askLast) {
      Y.askLast = Y.tt;
      Y.lwN0 = lwCount;
      const who = Y.crew[0] || Y.drag[0];
      if (who) who.say(LW_TX.ask, 3.2);
      lastWordsNudge();
    }
    const done = Y.d !== me ? Y.tt >= 3.8 : Y.askLast && (Y.tt - Y.askLast >= 5 || (lwCount > Y.lwN0 && performance.now() - lwAt > 1600));
    if (done) {
      Y.next('count');
      Y.cn = -1;
    }
  }

  updateCount(Y, K, dt) {
    const C = Y.S;
    K.set(Y, 1);
    K.float(Y, Y.t);
    if (Y.kind === 'sling') K.band(Y);
    const n = Math.floor(Y.tt / 0.65);
    if (n !== Y.cn && n < 3) {
      Y.cn = n;
      Y.crew.slice(0, 3).forEach(o => o.say(YEET_SHOW_TX.count[n], 0.6));
      this.se('tick', Y);
      this.caption(Y, 'count', 3 - n);
    }
    if (Y.kind !== 'dou') {
      Y.crew.forEach(o => {
        o.anim = 'cheer';
        o.faceTo(C.x, C.z, dt * 6);
      });
    }
    K.count(Y, dt);
    if (Y.tt >= 1.95) Y.next('act');
  }

  moveFlight(Y, K, dt) {
    switch (Y.float) {
      case true:
        Y.vy = Math.min(5.5, Y.vy + dt * 2.2);
        Y.fx += Y.vx * dt + Math.sin(Y.ft * 2.2) * 0.02;
        Y.fy += Y.vy * dt;
        Y.fz += Y.vz * dt;
        break;
      case 'rocket':
        Y.vy = Math.min(26, Y.vy + dt * 16);
        Y.fy += Y.vy * dt;
        break;
      case 'carry':
        Y.vy = Math.min(Y.vmax || 14, Y.vy + dt * (Y.acc || 9));
        Y.fx += Y.vx * dt;
        Y.fy += Y.vy * dt;
        Y.fz += Y.vz * dt;
        break;
      case 'gone':  break;
      default:
        Y.vy -= 5.2 * dt;
        Y.fx += Y.vx * dt;
        Y.fy += Y.vy * dt;
        Y.fz += Y.vz * dt;
        Y.spin += dt * 11;
        Y.rx = -Math.PI / 2 - Y.spin;
    }
    Y.px = Y.fx;
    Y.py = Y.fy;
    Y.pz = Y.fz;
    if (Y.float === true) {
      Y.rx = Math.sin(Y.ft * 2) * 0.15;
      K.float(Y, Y.t);
    }
    if (Y.float === 'rocket') Y.rx = 0;
    if (Y.float === 'rocket' || Y.float === 'carry') {
      const object = Y.carry;
      const offset = Y.carryOff;
      object.position.set(Y.px + offset.dx, Y.py + offset.dy, Y.pz + offset.dz);
      if (Y.float === 'rocket' && Math.random() < 0.8) {
        this.puff(Y, object.position.x + R(-0.3, 0.3), object.position.y - 0.1, object.position.z + R(-0.3, 0.3), 1.0, 0xFFB347);
      }
    }
  }

  hideBalloons(Y) {
    for (const B of Y.balls || []) {
      B.b.visible = false;
      B.s.visible = false;
    }
  }

  updateFlight(Y, K, dt) {
    Y.ft += dt;
    this.moveFlight(Y, K, dt);
    Y.sq = 1;
    Y.drag.forEach(g => g.anim = 'cheer');
    K.fly(Y, dt);
    const mine = Y.d === me;
    const starAt = Y.float === true ? 2.6 : Y.float === 'rocket' ? 1.6 : 1.4;
    if (Y.ft > starAt && !Y.star && !mine) {
      Y.star = starPop(Y.fx, Y.fy, Y.fz);
      Y.starT = 0;
      this.se('twinkle', Y);
    }
    if (Y.ft > starAt && mine && !Y.hide) {
      Y.hide = true;
      lastWordsClose(true);
      this.hideBalloons(Y);
    }
    if (Y.star) {
      Y.starT += dt;
      const s = Y.starT < 0.18 ? Y.starT / 0.18 * 2.4 : Math.max(0, 2.4 - (Y.starT - 0.18) * 3.2);
      Y.star.scale.setScalar(s + 0.01);
      Y.star.material.rotation = Y.starT * 4;
      if (Y.starT > 0.15) {
        Y.hide = true;
        this.hideBalloons(Y);
        if (Y.float === 'rocket') Y.carry.visible = false;
      }
    }
    return Y.ft > starAt + (mine ? 0.15 : 0.8);
  }

  releaseActor(o) {
    o.yeeting = false;
    o.fixed = false;
    o.jump = 0;
    o.anim = null;
    if (!o.gone) newTarget(o);
  }

  end(Y) {
    const { d } = Y;
    if (Y.star) sceneSpr.remove(Y.star);
    for (const P of Y.puffs || []) this.removePuff(P);
    for (const m of Y.meshes) {
      m.traverse(o => o.visible = false);
      m.parent?.remove(m);
    }
    for (const o of [...Y.drag, ...Y.crew]) {
      if (!o?.bubble) continue;
      o.bubble.material.depthTest = true;
      o.bubble.renderOrder = 0;
    }
    for (const o of Y.crew) {
      o.y = 0;
      this.releaseActor(o);
    }
    for (const g of Y.drag) {
      const k = guards.indexOf(g);
      if (k < 0) {
        this.releaseActor(g);
        continue;
      }
      const [px, pz] = GUARD_POST[k];
      Object.assign(g, { x: px, z: pz, gy: 0, h: Math.PI, moving: 0, mv: 0, fixed: true, state: 'guard', anim: null });
    }
    if (d !== me) {
      d.gone = true;
      d.doll.root.visible = false;
      d.tag.visible = false;
      d.bubble.visible = false;
      d.bubbleT = 0;
      d.yeeting = false;
      const root = d.doll.root;
      root.rotation.order = 'XYZ';
      root.rotation.x = 0;
      root.scale.set(1, 1, 1);
    }
    if (Y.onDone) {
      const done = Y.onDone;
      Y.onDone = null;
      setTimeout(done, 300);
    }
  }

  pose() {
    if (!this.yeets.some(Y => Y.d === me) && !(ofx && !ofx.yeet)) me.tag.visible = false;
    for (const Y of this.yeets) {
      const { d } = Y;
      const D = d.doll;
      const root = D.root;
      if (Y.hide || (d === me && ofx && ofx.pov)) {
        root.visible = false;
        d.tag.visible = false;
        d.bubble.visible = false;
        D.shadow.visible = false;
        continue;
      }
      root.rotation.order = 'YXZ';
      root.position.set(Y.px, Y.py, Y.pz);
      root.rotation.y = Y.ry;
      root.rotation.x = Y.rx;
      root.scale.set(1 + (1 - Y.sq) * 0.5, 1, Y.sq);
      const top = Y.ph === 9 ? 1.0 : Y.st === 'grab' ? 1.95 : 1.55;
      d.tag.position.set(Y.px, Y.py + top, Y.pz);
      d.bubble.position.set(Y.px, Y.py + top + 0.25, Y.pz);
      const ks = clamp(camera.position.distanceTo(d.tag.position) / 9, 1, 1.9) * (d === me ? 0.78 : 1);
      d.tag.scale.set(1.95 * ks, 0.427 * ks, 1);
      if (d === me) d.tag.visible = true;
      D.shadow.position.set(Y.px, Y.gy + 0.03, Y.pz);
      D.shadow.visible = Y.py - Y.gy < 1.6;
    }
  }
}