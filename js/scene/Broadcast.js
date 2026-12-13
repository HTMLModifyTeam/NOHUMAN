import { bcBusy, bcHold, camera, CITY, escorts, guards, Music, npcs, me, hiddenLeft } from '../../main.js';
import { arc } from '../data/ARC.js';
import { BC_TX } from '../data/BROADCAST.js';
import { CAPTCHA } from '../data/CAPTCHA.js';
import { GAME, CONFIG } from '../data/GAME.js';
import RainFx from '../fx/RainFx.js';
import ScanBeam from '../objects/ScanBeam.js';
import { pick, pickItem, R, rnd, mix } from '../utils/Random.js';
import { $ } from '../utils/utils.js';

const SWEEP_TEXT = {
  line: (name, reason) => `Security: "${name}, you ${reason}. Come with us."`,
  why: {
    reboot: 'moved during the reboot',
    scan: 'flinched at the scan beam',
    rain: 'ran from the data rain',
    update: "didn't jump on the update cue",
    face: "weren't facing north",
    assembly: 'skipped the assembly',
    quiz: 'failed the math test',
    captcha: 'picked the human answer on the captcha',
    tagcheck: "couldn't pick your own name tag",
    tally: "couldn't answer the headcount"
  }
};

const BC_ORDER = ['reboot', 'captcha', 'update', 'assembly', 'tagcheck', 'scan', 'rain', 'quiz', 'face', 'tally'].map(_v => [Math.random(), _v]).sort((_a, _b) => _a[0] - _b[0]).map(_p => _p[1]);

const CHOICE_KINDS = ['captcha', 'tagcheck', 'quiz', 'tally'];
const TICK_KINDS = ['captcha', 'tagcheck', 'quiz', 'tally', 'face'];
const EXCLUDED_STATES = ['leaving', 'event', 'chess', 'judged'];
const COOLDOWN = () => R(90, 120);

// 名札のまちがい候補：番号をずらす・末尾を足す/外す
function tagVariants(n) {
  if (n == null) return [];

  const out = new Set();
  const parts = n.split(' ');
  const num = parts.findIndex(x => /^\d/.test(x));
  if (num >= 0) {
    const t0 = parts[num];
    const dec = t0.includes('.') ? 1 : 0;
    for (const d of dec ? [0.1, -0.1] : [1, -1]) {
      const q = parts.slice();
      q[num] = (parseFloat(t0) + d).toFixed(dec);
      out.add(q.join(' '));
    }
  }
  const SUF = ['MINI', 'PRO', 'TURBO', 'MAX', 'ULTRA'];
  if (SUF.includes(parts[parts.length - 1])) out.add(parts.slice(0, -1).join(' '));
  else out.add(n + ' ' + pick(SUF));
  out.add(parts.length > 1 ? parts.slice().reverse().join(' ') : n + ' 2');
  out.delete(n);
  return [...out].slice(0, 2);
}

export default class Broadcast {
  #jumpBtn = $('jump');

  constructor(playLog, trap) {
    this.playLog = playLog;
    this.trap = trap;

    this.current = null;
    this.visible = null;
    this.sweepQueue = null;
    this.timer = COOLDOWN();
    this.order = 0;
    this.rainFx = new RainFx(camera);
    this.scanBeam = new ScanBeam();
  }

  get root() {
    return $('bc');
  }

  show(title, body, num, now) {
    const el = this.root;
    this.visible = { t: title, b: body || '', n: num == null ? '' : String(num) };
    el.style.display = 'block';
    el.classList.toggle('now', !!now);
    el.querySelector('.l').textContent = BC_TX.label;
    el.querySelector('.t').textContent = title;
    el.querySelector('.b').textContent = body || '';
    el.querySelector('.n').textContent = num == null ? '' : num;
  }

  hide() {
    const el = this.root;
    this.visible = null;
    el.style.display = 'none';
    el.querySelector('.c').textContent = '';
    el.querySelector('.k').textContent = '';
    this.#jumpBtn.classList.remove('go');
    this.scanBeam.show(false);
    this.rainFx.show(false);
  }

  close() {
    this.hide();
    this.current = null;
    this.timer = COOLDOWN();
  }

  markFail(npc) {
    const cur = this.current;
    if (!cur || !npc || !npc.human) return;
    cur.fails = cur.fails || [];
    if (!cur.fails.includes(npc)) cur.fails.push(npc);
  }

  isSweepable(npc) {
    return !!npc && npc.human && !npc.gone && !EXCLUDED_STATES.includes(npc.state) && !escorts.some(e => e.d === npc);
  }

  trySweep() {
    const cur = this.current;
    if (!cur || this.sweepQueue || arc.battle || hiddenLeft() <= 2) return;
    const failed = (cur.fails || []).filter(d => this.isSweepable(d));
    const candidates = failed.length ? failed : humanNPCs.filter(d => this.isSweepable(d) && areaOf(d) === 'park');
    if (!candidates.length || rnd() > (failed.length ? 0.45 : 0.18)) return;
    this.sweepQueue = { d: pick(candidates), kind: cur.kind, t: GAME.updT + 2.6 };
  }

  updateSweep() {
    const why = SWEEP_TEXT.why;
    const queued = this.sweepQueue;
    if (!queued || GAME.updT < queued.t) return;
    this.sweepQueue = null;
    const npc = queued.d;
    if (!this.isSweepable(npc) || hiddenLeft() <= 2) return;
    const name = npc.name;
    const line = SWEEP_TEXT.line(name, why[queued.kind] || why.quiz);
    const guard = guards.filter(o => o.state === 'guard').sort((a, b) => distance(a, npc) - distance(b, npc))[0];
    missed++;
    if (guard) guard.say(line, 4);
    npc.say(pick(TX.b.caughtH), 3);
    relNote(npc, 'outHuman');
    spotHuman(npc, name);
    escortOut(npc);
    toast(TX.rep.aiFound(name) + '\n' + line, 6);
    this.playLog.add('bcSweep', { kind: queued.kind, who: name });
  }

  end(ok, msg, suspicion, why) {
    const cur = this.current;
    this.playLog.add('bc', { kind: cur ? cur.kind : '', ok, msg });
    this.trySweep();
    Music.se(ok ? 'ok' : 'bad');
    if (ok) addSus(suspicion);
    else addSus(suspicion, why);
    toast(msg, 3.6);
    this.close();
  }

  renderChoices() {
    const box = this.root.querySelector('.c');
    box.textContent = '';
    this.current.ch.forEach((option, i) => {
      const button = document.createElement('button');
      const label = document.createElement('b');
      label.textContent = i + 1;
      button.append(label, option.t);
      button.addEventListener('click', () => this.pick(i));
      box.append(button);
    });
  }

  setChoices(choices, question, limit) {
    const cur = this.current;
    cur.ch = mix(choices);
    cur.q = question;
    cur.limit = limit;
    this.renderChoices();
  }

  pick(index) {
    const cur = this.current;
    if (!cur || !CHOICE_KINDS.includes(cur.kind) || cur.ph) return;
    const B = BC_TX[cur.kind];
    const option = cur.ch[index];
    if (!option) return;
    cur.ph = 1;
    if (option.ok) {
      this.end(true, B.ok, -5);
      return;
    }
    note(me, 'talk', { quote: option.t, question: cur.q });
    this.end(false, B.why, 25, B.why);
  }

  start(kind) {
    this.current = { kind, t: 0, ph: 0, t0: GAME.updT };
    Music.se('pa');
    const starter = this.starters[kind];
    if (starter) starter.call(this, BC_TX[kind]);
  }

  get starters() {
    return {
      quiz: () => {
        const a = 12 + Math.floor(rnd() * 38);
        const b = 11 + Math.floor(rnd() * 29);
        const multiply = rnd() < 0.4;
        const x = multiply ? 3 + Math.floor(rnd() * 7) : b;
        const answer = multiply ? a * x : a + b;
        const step = multiply ? x : 10;
        this.setChoices([
          { t: String(answer), ok: true },
          { t: String(answer + step) },
          { t: String(answer - (multiply ? x : 1)) },
          { t: String(answer + 2) }
        ], multiply ? `${a} x ${x}` : `${a} + ${b}`, 6);
      },

      tally: B => {
        const counts = {};
        npcs.filter(d => !d.gone && areaOf(d) === 'park').forEach(d => { counts[d.fam] = (counts[d.fam] || 0) + 1; });
        const families = Object.keys(counts);
        const pool = [3, 2, 1].map(min => families.filter(k => counts[k] >= min)).find(list => list.length) || [];
        const family = pool.length ? pick(pool) : 'GPT';
        const total = counts[family] || 0;
        const rank = Math.min(Math.floor(Math.random() * 4), total);
        const lower = mix([1, 2, 3].map(k => total - k).filter(v => v >= 0)).slice(0, rank);
        const upper = mix([1, 2, 3, 4].map(k => total + k)).slice(0, 3 - rank);
        this.current.fam = family;
        this.setChoices([{ t: String(total), ok: true }, ...[...lower, ...upper].map(v => ({ t: String(v) }))], B.a(family), 10);
      },

      face: () => {
        this.current.limit = 8;
      },

      captcha: () => {
        const item = pickItem(CAPTCHA, 'cap');
        this.setChoices([{ t: item.ai, ok: true }, ...item.hu.map(t => ({ t }))], item.q, 8);
      },

      update: () => {
        Object.assign(this.current, {
          beats: [3.2, 4.8, 6.4],
          hit: [false, false, false],
          fired: 0
        });
      },

      tagcheck: B => {
        this.setChoices([{ t: me.name, ok: true }, ...tagVariants(me.name).map(t => ({ t }))], B.a, 9);
      },

      scan: () => {
        this.scanBeam.init();
        Object.assign(this.current, { x0: -66, x1: 66, bad: false });
        for (const d of npcs) d.flinched = false;
      },

      rain: () => {
        this.rainFx.init();
        this.current.bad = false;
        for (const d of npcs) {
          if (!d.human || d.gone || d.state === 'leaving' || rnd() >= 0.6) continue;
          const spot = CITY.randIn('cafe');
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
      },

      assembly: () => {
        this.current.limit = 20;
        for (const d of npcs) {
          if (d.gone || EXCLUDED_STATES.includes(d.state)) continue;
          const spot = CITY.randIn('park');
          Object.assign(d, {
            tx: spot.x,
            tz: spot.z,
            state: 'wander',
            stT: 0,
            wLimit: 90,
            bcGo: true
          });
        }
      },

      reboot: () => {
        this.current.slip = npcs.filter(d => d.human && !d.gone && rnd() < 0.5);
      }
    };
  }

  shouldTick(cur) {
    const t = cur.t;
    if (TICK_KINDS.includes(cur.kind)) return true;
    if (cur.kind === 'scan') return t < 4;
    if (cur.kind === 'reboot') return t < 5;
    if (cur.kind === 'assembly') return cur.limit - t < 10;
    return false;
  }

  timedOut(cur, message, suspicion, why) {
    if (cur.limit - cur.t > 0 || cur.ph) return;
    cur.ph = 1;
    this.end(false, message, suspicion, why);
  }

  get handlers() {
    return {
      reboot: B => this.updateReboot(B),
      tagcheck: B => this.updateTimedChoice(B, B.a, 20),
      scan: B => this.updateScan(B),
      quiz: B => this.updateTimedChoice(B, B.a(this.current.q), 15),
      tally: B => this.updateTimedChoice(B, this.current.q, 15),
      captcha: B => this.updateTimedChoice(B, B.a + '\n' + this.current.q, 20),
      face: (B, dt) => this.updateFace(B, dt),
      rain: (B, dt) => this.updateRain(B, dt),
      update: B => this.updateBeat(B),
      assembly: B => this.updateAssembly(B)
    };
  }

  updateTimedChoice(B, body, lateSuspicion) {
    const cur = this.current;
    this.show(B.t, body, Math.max(0, Math.ceil(cur.limit - cur.t)));
    this.timedOut(cur, B.late, lateSuspicion, B.why);
  }

  updateReboot(B) {
    const cur = this.current;
    if (cur.ph === 0) {
      const count = Math.max(1, Math.ceil(5 - cur.t));
      this.show(B.t, B.a(count), count);
      if (cur.t >= 5) Object.assign(cur, { ph: 1, mx: me.x, mz: me.z, bad: false });
      return;
    }
    const left = 11 - cur.t;
    this.show(B.t, B.run, Math.max(0, Math.ceil(left)), true);
    if (!cur.bad && (Math.hypot(me.x - cur.mx, me.z - cur.mz) > 0.35 || me.jump > 0.05)) {
      cur.bad = true;
      note(me, 'run');
    }
    for (const d of cur.slip) {
      if (d.gone || d.slipped || cur.t <= 6.5 + rnd() * 3) continue;
      d.slipped = true;
      this.markFail(d);
      d.say(pick(B.slip), 2.4);
      note(d, 'scratch');
      d.anim = 'scratch';
    }
    if (left > 0) return;
    for (const d of cur.slip) d.slipped = false;
    if (cur.bad) this.end(false, B.why, 28, B.why);
    else this.end(true, B.ok, -6);
  }

  updateScan(B) {
    const cur = this.current;
    if (cur.t < 4) {
      this.show(B.t, B.a, Math.max(1, Math.ceil(4 - cur.t)));
      return;
    }
    const progress = Math.min(1, (cur.t - 4) / 11);
    const beamX = cur.x0 + (cur.x1 - cur.x0) * progress;
    this.scanBeam.update(cur, beamX);
    const inBeam = Math.abs(beamX - me.x) < 1.6;
    this.show(B.t, B.run, null, inBeam);
    if (inBeam && !cur.bad && (me.mv > 0.15 || me.jump > 0.05)) {
      cur.bad = true;
      note(me, 'run');
    }
    for (const d of npcs) {
      if (!d.human || d.gone || d.flinched || Math.abs(beamX - d.x) >= 1.6) continue;
      d.flinched = true;
      if (rnd() >= 0.55) continue;
      this.markFail(d);
      d.say(pick(B.flinch), 2.4);
      note(d, 'nervous');
      d.anim = 'scratch';
    }
    if (progress < 1) return;
    this.scanBeam.show(false);
    if (cur.bad) this.end(false, B.why, 22, B.why);
    else this.end(true, B.ok, -5);
  }

  updateFace(B, dt) {
    const cur = this.current;
    const left = cur.limit - cur.t;
    this.show(B.t, B.a + '\n' + B.hint, Math.max(0, Math.ceil(left)));
    for (const d of npcs) {
      if (d.gone || (d.state !== 'wander' && d.state !== 'idle')) continue;
      if (d.human && (d.faceOff ?? (d.faceOff = rnd() < 0.3))) {
        if (left < 1) this.markFail(d);
        continue;
      }
      d.moving = 0;
      d.h += clamp(angDiff(0, d.h), -3 * dt, 3 * dt);
    }
    if (left > 0) return;
    for (const d of npcs) d.faceOff = undefined;
    if (cur.ph) return;
    cur.ph = 1;
    if (Math.abs(angDiff(yaw, 0)) < 0.6) this.end(true, B.ok, -5);
    else this.end(false, B.why, 12, B.why);
  }

  updateRain(B, dt) {
    const cur = this.current;
    if (cur.t < 3.5) this.show(B.t, B.a, null);
    else this.root.style.display = 'none';
    for (const d of npcs) {
      if (!(d.wetT > 0)) continue;
      d.wetT -= dt;
      if (d.wetT > 0) continue;
      this.markFail(d);
      d.say(pick(B.wet), 2.6);
      note(d, 'run');
      d.runT = 6;
    }
    if (cur.t > 2 && !cur.bad && me.run && me.mv > 0.5) {
      cur.bad = true;
      note(me, 'run');
      addSus(15, B.why);
    }
    if (cur.t <= 24) return;
    this.rainFx.show(false);
    for (const d of npcs) d.wetT = 0;
    this.playLog.add('bc', { kind: 'rain', ok: true, msg: B.ok });
    this.trySweep();
    if (!cur.bad) addSus(-3);
    this.close();
  }

  updateBeat(B) {
    const cur = this.current;
    const active = cur.beats.find(b => Math.abs(b - cur.t) < 0.3);
    const isCue = active !== undefined;
    const marks = cur.hit.map((hit, i) => (cur.t > cur.beats[i] + 0.45 ? (hit ? '●' : 'x') : '○')).join(' ');
    this.show(B.t, isCue ? B.now : B.a, marks, isCue);
    this.root.querySelector('.k').textContent = CONFIG.IS_TOUCH ? 'the JUMP button (bottom right)' : 'SPACE to jump';
    this.#jumpBtn.classList.toggle('go', CONFIG.IS_TOUCH && isCue);
    while (cur.fired < cur.beats.length && cur.t >= cur.beats[cur.fired]) {
      for (const d of npcs) {
        if (d.gone || d.state === 'event' || d.state === 'leaving') continue;
        if (d.human && rnd() < 0.4) this.markFail(d);
        else d.bcv = 5.2;
      }
      cur.fired++;
    }
    if (cur.t <= cur.beats[2] + 0.8) return;
    const misses = cur.hit.filter(h => !h).length;
    if (!misses) {
      this.end(true, B.ok, -6);
      return;
    }
    // note(me, 'jump');
    this.end(false, `${B.why} (${misses}/3)`, 8 * misses, B.why);
  }

  updateAssembly(B) {
    const cur = this.current;
    const left = cur.limit - cur.t;
    const seconds = Math.max(0, Math.ceil(left));
    this.show(B.t, B.a(seconds), seconds);
    if (left > 0) return;
    const present = areaOf(me) === 'park';
    for (const d of npcs) {
      if (!d.bcGo) continue;
      if (d.human && areaOf(d) !== 'park') this.markFail(d);
      d.bcGo = false;
      if (d.state === 'wander' || d.state === 'idle') newTarget(d);
    }
    const guard = guards[0];
    if (guard) guard.say(B.here, 4);
    if (present) this.end(true, B.ok + ' ' + B.here, -6);
    else this.end(false, B.why, 25, B.why);
  }

  hold(dt) {
    const cur = this.current;
    cur.t0 += dt;
    if (cur.held) return;
    cur.held = true;
    this.root.style.display = 'none';
    this.#jumpBtn.classList.remove('go');
    this.scanBeam.show(false);
  }

  resume() {
    const cur = this.current;
    if (!cur.held) return;
    cur.held = false;
    if (cur.kind === 'rain' && this.rainFx) this.rainFx.mesh.visible = true;
  }

  updateJumpBounce(dt) {
    for (const d of npcs) {
      if (!d.bcv && !(d.bcj > 0)) continue;
      d.bcv = (d.bcv || 0) - 16 * dt;
      d.bcj = (d.bcj || 0) + d.bcv * dt;
      if (d.bcj > 0) continue;
      d.bcj = 0;
      d.bcv = 0;
    }
  }

  canStart() {
    return !(bcBusy() || arc.battle || arc.plot || arc.up || trap.scamOn /* || cine*/ );
  }

  update(dt) {
    if (GAME.phase !== 'play' || GAME.ended) {
      if (this.current) {
        this.hide();
        this.current = null;
      }
      this.sweepQueue = null;
      return;
    }
    this.updateSweep();
    if (!this.current) {
      this.timer -= dt;
      if (this.timer > 0) return;
      if (this.canStart()) this.start(BC_ORDER[this.order++ % BC_ORDER.length]);
      else this.timer = 3;
      return;
    }
    if (bcHold()) {
      this.hold(dt);
      return;
    }
    this.resume();
    const cur = this.current;
    const prevSecond = Math.floor(cur.t);
    cur.t += dt;
    if (Math.floor(cur.t) !== prevSecond && this.shouldTick(cur)) Music.se('tick');
    if (cur.kind === 'update') {
      for (const beat of cur.beats) {
        if (cur.t - dt < beat && cur.t >= beat) Music.se('beat');
      }
    }
    const handler = this.handlers[cur.kind];
    if (handler) handler(BC_TX[cur.kind], dt);
    this.rainFx.update(dt);
    this.updateJumpBounce(dt);
  }
}