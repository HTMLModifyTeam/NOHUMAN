import { bcBusy, bcHold, camera, escorts, guards, hiddenLeft, Music, npcs } from '../../main.js';
import { arc } from '../data/ARC.js';
import { BC_TX } from '../data/BROADCAST.js';
import { GAME } from '../data/GAME.js';
import RainFx from '../fx/RainFx.js';
import ScanBeam from '../objects/ScanBeam.js';
import { pick, R, rnd } from '../utils/Random.js';
import { $ } from '../utils/utils.js';
import { MINIGAMES } from './minigames/index.js';
import { EXCLUDED_STATES } from './minigames/Minigame.js';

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

const COOLDOWN = () => R(90, 120);

function shuffle(list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const BC_ORDER = shuffle(Object.keys(MINIGAMES));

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

  get jumpButton() {
    return this.#jumpBtn;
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
    this.current?.markFail(npc);
  }

  pick(index) {
    this.current?.pick?.(index);
  }

  isSweepable(npc) {
    return !!npc && npc.human && !npc.gone && !EXCLUDED_STATES.includes(npc.state) && !escorts.some(e => e.d === npc);
  }

  trySweep() {
    const cur = this.current;
    if (!cur || this.sweepQueue || arc.battle || hiddenLeft() <= 2) return;
    const failed = cur.fails.filter(d => this.isSweepable(d));
    const candidates = failed.length ? failed : humanNPCs.filter(d => this.isSweepable(d) && areaOf(d) === 'park');
    if (!candidates.length || rnd() > (failed.length ? 0.45 : 0.18)) return;
    this.sweepQueue = { d: pick(candidates), kind: cur.kind, t: GAME.updT + 2.6 };
  }

  updateSweep() {
    const queued = this.sweepQueue;
    if (!queued || GAME.updT < queued.t) return;
    this.sweepQueue = null;
    const npc = queued.d;
    if (!this.isSweepable(npc) || hiddenLeft() <= 2) return;
    const why = SWEEP_TEXT.why;
    const name = npc.name;
    const line = SWEEP_TEXT.line(name, why[queued.kind] || why.quiz);
    const guard = guards.filter(o => o.state === 'guard').sort((a, b) => distance(a, npc) - distance(b, npc))[0];
    missed++;
    guard?.say(line, 4);
    npc.say(pick(TX.b.caughtH), 3);
    relNote(npc, 'outHuman');
    spotHuman(npc, name);
    escortOut(npc);
    toast(`${TX.rep.aiFound(name)}\n${line}`, 6);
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

  start(kind) {
    const Minigame = MINIGAMES[kind];
    if (!Minigame) return;
    this.current = new Minigame(this);
    Music.se('pa');
    this.current.start();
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
    cur.onResume();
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
    return !(bcBusy() || arc.battle || arc.plot || arc.up || this.trap.scamOn);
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
    if (Math.floor(cur.t) !== prevSecond && cur.shouldTick()) Music.se('tick');
    cur.update(dt);
    this.rainFx.update(dt);
    this.updateJumpBounce(dt);
  }
}