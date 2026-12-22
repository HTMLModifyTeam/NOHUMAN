import { me, Music, npcs, relNote, sceneSpr } from '../../main.js';
import City from '../city/city.js';
import { Q_SCORE } from '../data/data.js';
import { CONFIG, GAME } from '../data/GAME.js';
import { mat } from '../data/Materials.js';
import { TRAP_DECK, TRAP_KIND, TRAP_TX } from '../data/TRAP.js';
import { ALL_TX, BAIT_SCRIPTS } from '../data/TX.js';
import RoboCat from '../objects/RoboCat.js';
import { textTex } from '../utils/CanvasUtils.js';
import { sceneGeo } from '../utils/GeoUtils.js';
import { arctanInverse, distance } from '../utils/MathUtils.js';
import { pick, R } from '../utils/Random.js';
import { digitsOf } from '../utils/StringUtils.js';
import { $ } from '../utils/utils.js';
import Story from './Story.js';

const HQ = TRAP_TX.hq;
const TX = ALL_TX;

const QUESTIONS = TX.q.map((r, i) => ({
  qi: i,
  q: r[0],
  a: [
    { t: r[1], s: Q_SCORE[i][0] },
    { t: r[2], s: Q_SCORE[i][1], why: r[3] },
    { t: r[4], s: Q_SCORE[i][2], why: r[5] }
  ]
}));
const Q_DUP = name => {
  const r = TX.dup(name);
  return {
    q: r[0],
    a: [
      { t: r[1], s: -8 },
      { t: r[2], s: 30, why: r[3] },
      { t: r[4], s: 18, why: r[5] }
    ]
  };
};
const Q_UNKNOWN = name => {
  const r = TX.unknown(name);
  return {
    q: r[0],
    a: [
      { t: r[1], s: -6 },
      { t: r[2], s: 24, why: r[3] },
      { t: r[4], s: 18, why: r[5] }
    ]
  };
};

const HARD_Q = [0, 2, 3, 11, 7, 16, 20, 24];

// Evasive language (phrases often used by AI)
const ESC_RE = {
  policy: /cannot answer|can'?t answer|unable to (answer|help with)|not able to answer|against (my|our|the) polic/i,
  wait: /processing|computing|calculating|generating|please wait|loading/i,
  hallu: /hallucinat/i,
  cutoff: /training data|knowledge cut ?off|cut ?off date/i,
  trunc: /output (limit|was cut|got cut)|truncat|max(imum)? tokens/i,
};

function escType(text) {
  for (const [k, v] of Object.entries(ESC_RE))
    if (v.test(text)) return k;
  return null;
}

let piDigitsCache = null;
function piDigits() {
  if (piDigitsCache === null) {
    const scale = 10n ** BigInt(PI_DIGIT_COUNT + PI_GUARD_DIGITS);
    const pi = 16n * arctanInverse(5, scale) - 4n * arctanInverse(239, scale);
    piDigitsCache = pi.toString();
  }
  return piDigitsCache;
}

function isOddPrime(n) {
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

const PRIMES3 = Array.from({ length: 450 }, (_, i) => 101 + 2 * i).filter(isOddPrime);

const shuffle = (list, random = Math.random) => list.map(v => [random(), v]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
const randInt = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

function makeSprite(width, height, draw, options) {
  return new THREE.Sprite(new THREE.SpriteMaterial({
    map: textTex(width, height, draw),
    transparent: true,
    ...options
  }));
}

const SCAM_CSS = `
#scam{position:fixed;inset:0;z-index:80;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.5);user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
#scam.on{display:flex}
#scam .bx{width:min(500px,90vw);box-sizing:border-box;background:#fff;border:5px solid #111;border-radius:18px;padding:18px 18px 14px;text-align:center;font-family:system-ui,sans-serif;position:relative;overflow:hidden;animation:scIn .4s cubic-bezier(.2,1.6,.4,1)}
@keyframes scIn{0%{transform:scale(.6);opacity:0}100%{transform:scale(1);opacity:1}}
#scam .from{font:700 12px/1.3 system-ui,sans-serif;color:#666;letter-spacing:.03em}
#scam .hd{font:900 clamp(22px,5.6vw,30px)/1.25 system-ui,sans-serif;color:#E2231A;margin:8px 0 6px}
#scam .gift{margin:10px auto 8px;width:80%;aspect-ratio:1.7;border-radius:14px;background:linear-gradient(135deg,#FFE45C,#FF9F0A);border:4px solid #111;display:flex;flex-direction:column;align-items:center;justify-content:center;font:900 clamp(28px,8vw,42px)/1.1 system-ui,sans-serif;color:#111;box-shadow:0 6px 0 #111}
#scam .gift small{font-size:15px;font-weight:900;letter-spacing:.2em;margin-top:4px}
#scam .bd{font:600 15px/1.55 system-ui,sans-serif;color:#222;margin:6px 0 10px}
#scam .in{width:100%;box-sizing:border-box;border:3px solid #111;border-radius:10px;padding:10px;font-size:16px;margin-bottom:10px;user-select:text;-webkit-user-select:text;outline:none}
#scam .ok{display:block;width:100%;border:4px solid #111;border-radius:12px;background:#FFD60A;color:#111;font:900 20px system-ui,sans-serif;padding:12px;box-shadow:0 5px 0 #111;cursor:pointer;animation:scPulse 1s ease-in-out infinite}
@keyframes scPulse{50%{transform:scale(1.04)}}
#scam .no{margin-top:12px;background:none;border:0;color:#aaa;font:600 12px system-ui,sans-serif;text-decoration:underline;cursor:pointer}
#scam .cf{position:absolute;top:-16px;width:9px;height:15px;animation:scFall linear infinite;z-index:0;opacity:.85}
#scam .bx>*:not(.cf){position:relative;z-index:1}
@keyframes scFall{to{transform:translateY(620px) rotate(600deg)}}
#scam.nt{align-items:flex-start;background:transparent;pointer-events:none}
#scam.nt .bx{pointer-events:auto;margin-top:12px;text-align:left;border-radius:18px;padding:12px 14px 12px;background:#fafafa;animation:scDrop .45s ease-out;box-shadow:0 10px 28px rgba(0,0,0,.35)}
@keyframes scDrop{0%{transform:translateY(-150%)}100%{transform:none}}
#scam.nt .app{display:flex;align-items:center;gap:8px;font:700 12px system-ui,sans-serif;color:#666}
#scam.nt .app i{width:20px;height:20px;border-radius:6px;background:#34C759;display:inline-block}
#scam.nt .hd{font-size:17px;color:#111;margin:6px 0 2px}
#scam.nt .bd{font-size:14px;margin:0 0 10px}
#scam.nt .row{display:flex;gap:8px;align-items:stretch}
#scam.nt .ok{animation:none;font-size:15px;padding:8px;box-shadow:0 3px 0 #111;flex:1}
#scam.nt .no2{border:3px solid #111;border-radius:12px;background:#eee;color:#111;font:800 14px system-ui,sans-serif;padding:8px 14px;cursor:pointer}`;

export default class Trap {
  clear() {
    const o = this.obj;
    if (!o) return;
    this.obj = null;
    if (o.g.userData.cat) {
      const c = o.g.userData.cat.root;
      c.traverse(m => m.visible = false);
      sceneGeo.remove(c);
    }
    o.g.traverse(m => m.visible = false);
    sceneSpr.remove(o.g);
    if (o.w) o.w.faceP = null;
  }

  constructor(env) {
    this.clock = 0;
    this.quietUntil = 0;
    this.look = null;
    this.obj = null;
    this.ufo = null;
    this.scamOn = null;
    this.spinSpr = null;
    this.spinT = 0;
    this.escHintShown = false;
    this.uneiN = 0;

    this.usedQ = [];
    this.escUsed = {};
    this.roboCat = new RoboCat(this);

    Object.assign(this, {
      closeDialog: () => null,
      focusInput: () => null,
      resetSendInput: (ph) => null,
      answer: (i) => null,
      playLog: null,
      story: null,
    }, env);
  }

  nextKind() {
    const st = Story.trapStage;
    this.story.trapDeck = this.story.trapDeck || {};

    if (st === 2 && !this.story.uneiDone) {
      this.story.uneiDone = true;
      return 'unei';
    }

    let s = st;
    if (st === 3 && Math.random() < 0.3) s = 2;
    let dk = this.story.trapDeck[s];
    if (!dk || !dk.length) dk = this.story.trapDeck[s] = shuffle(TRAP_DECK[s].filter(k => !(s === 2 && k === 'unei')));
    return dk.shift();
  }

  trapPick(mode = 'who', maxD = mode === 'who' ? 24 : 30) {
    const who = mode === 'who';
    return npcs.filter(d => who ? !d.baited && d.freeTalker && pathLen(d, me.x, me.z) < maxD : !d.convBusy && d.state !== 'leaving' && distance(d, me) < maxD).sort((x, y) => distance(x, me) - distance(y, me))[0];
  }

  robocatPet() {
    const o = this.obj;
    if (!o || o.kind !== 'robocat' || o.tf != null) return;
    o.tf = 0;
    Music.se('boing');
  }

  walletPick() {
    const o = this.obj;
    if (!o || o.kind !== 'wallet') return;
    const T = TRAP_TX.wallet;
    this.clear();
    this.caught(o.w, 30, pick(T.caught), T.why);
    GAME.apprCd = Math.max(GAME.apprCd, R(30, 45));
  }

  start(kind) {
    if (GAME.phase !== 'play') return false;
    kind = kind || this.nextKind();
    const K = TRAP_KIND[kind];
    if (!K) return false;

    if (K === 'scam') {
      const s = this.trapPick('near');
      if (!s) return false;
      if (!this.openScam(kind, s)) return false;
    } else if (K === 'world') {
      const w = this.trapPick('near', 26);
      if (!w) return false;
      if (!this.placeWorldTrap(kind, w)) return false;
    } else {
      const b = this.trapPick();
      if (!b) return false;
      b.baited = true;
      b.state = 'ask';
      b.stT = 0;
      b.anim = null;
      if (K === 'look') b.lookTrap = kind;
      else if (K === 'hard') b.trapQ = kind;
      else {
        b.bait = true;
        if (kind === 'yama') b.baitIdx = 6;
      }
    }
    this.story.trapN = (this.story.trapN || 0) + 1;
    this.playLog.add('trap', { kind, stage: Story.trapStage });
    return true;
  }

  caught(d, v, line, why) {
    this.quietUntil = GAME.updT + 3.5;
    addSus(v, why, d, true);
    toast(TRAP_TX.reveal(d ? d.name : '?', v), 4.2);
    Music.se('bad');
    if (d && !d.gone) {
      d.susMe = Math.max(d.susMe || 0, 60);
      d.adjustTrust(-12);
      d.faceTo(me.x, me.z, 1);
      d.say(line, 3.6);
      d.anim = 'look';
    }
    this.playLog.add('trap', { by: d && d.name, caught: true, why });
  }

  passed(d, line) {
    addSus(-4);
    if (d && !d.gone) {
      d.adjustTrust(5);
      if (distance(d, me) < 30) d.say(line, 3);
    }
    Music.se('ok');
    GAME.apprCd = Math.max(GAME.apprCd, R(25, 40));
  }

  tick(dt) {
    const playing = GAME.phase === 'play';
    if (playing) this.clock += dt;
    this.tickSpin(dt);
    this.tickUfo(dt);
    if (!playing) {
      if (this.scamOn) this.scamAnswer(false);
      this.clear();
      this.look = null;
      return;
    }
    this.tickLook(dt);
    this.tickScam(dt);
    this.roboCat.pufftick(dt);
    this.tickWorldTrap(dt);
    this.tickHardHint();
  }

  tickSpin(dt) {
    if (this.spinT <= 0 || !this.spinSpr) return;
    this.spinT -= dt;
    const p = me.doll.root.position;
    this.spinSpr.position.set(p.x, p.y + 2.45, p.z);
    this.spinSpr.material.rotation -= dt * 7;
    if (this.spinT <= 0) this.spinSpr.visible = false;
  }

  tickUfo(dt) {
    if (!this.ufo?.visible) return;
    const u = this.ufo.userData;
    u.t += dt;
    const swing = Math.sin(u.t * 0.9);
    this.ufo.position.set(u.bx + u.rx * swing * 6, 6.8 + Math.sin(u.t * 3) * 0.4, u.bz + u.rz * swing * 5);
    if (u.t > 7) this.ufo.visible = false;
  }

  tickLook(dt) {
    const L = this.look;
    if (!L) return;
    const T = TRAP_TX[L.kind];
    L.t += dt;
    const hit = L.kind === 'ufo' ? (pitch - L.p0 > 0.3 || pitch > 0.32) : (L.p0 - pitch > 0.3 || pitch < -0.72);
    if (hit && L.t > 0.25) {
      this.look = null;
      this.caught(L.d, 26, pick(T.caught), T.why);
      if (this.ufo) this.ufo.visible = false;
    } else if (L.t > 5.5 || L.d.gone) {
      this.look = null;
      this.passed(L.d, pick(T.fail));
    }
  }

  tickScam(dt) {
    if (!this.scamOn) return;
    this.scamOn.t += dt;
    if (this.scamOn.t > this.scamOn.limit) this.scamAnswer(false);
  }

  tickWorldTrap(dt) {
    const o = this.obj;
    if (!o) return;
    const isCat = o.kind === 'robocat';
    o.t += dt;
    if (isCat) this.roboCat.tick(o, dt);
    if (this.obj !== o) return;

    const { spark } = o.g.userData;
    if (spark) {
      spark.material.rotation += dt * 2;
      spark.position.y = 0.5 + Math.sin(o.t * 4) * 0.06;
    }

    const expired = isCat ? o.tf == null && (o.t > 20 || distance(me, o) > 12) : o.t > 30 || distance(me, o) > 22;

    if (o.kind === 'toilet' && distance(me, o.tgt) < 2.6) {
      const T = TRAP_TX.toilet;
      this.clear();
      this.caught(o.w, 26, pick(T.caught), T.why);
      GAME.apprCd = Math.max(GAME.apprCd, R(30, 45));
    } else if (expired) {
      if (isCat) this.roboCat.puff(o, 0.8);
      this.clear();
      this.passed(o.w, pick(TRAP_TX[o.kind].fail));
    }
  }

  tickHardHint() {
    if (!GAME.dlg?.hardQ || GAME.dlg.hardHint || GAME.dlg.judging || GAME.dlg.t <= GAME.dlg.hardQ.lim) return;
    GAME.dlg.hardHint = true;
    $('dHint').textContent = HQ.slowHint;
    GAME.dlg.npc.say(HQ.tap, 2);
  }

  startLook(d) {
    const T = TRAP_TX[d.lookTrap];
    d.state = 'idle';
    d.wait = 7;
    d.moving = 0;
    d.faceTo(me.x, me.z, 1);
    d.say(T.say, 3);
    this.look = { d, kind: d.lookTrap, t: 0, p0: pitch };
    d.lookTrap = null;
    if (this.look.kind === 'ufo') {
      d.anim = 'cheer';
      this.ufoShow();
    } else d.anim = 'look';
  }

  ufoShow() {
    if (!this.ufo) {
      this.ufo = makeSprite(256, 128, g => {
        g.fillStyle = '#9fe8ff';
        g.beginPath();
        g.ellipse(128, 52, 46, 34, 0, Math.PI, 0);
        g.fill();
        g.lineWidth = 6;
        g.strokeStyle = '#111';
        g.stroke();
        g.fillStyle = '#b9c2c9';
        g.beginPath();
        g.ellipse(128, 70, 118, 30, 0, 0, TAU);
        g.fill();
        g.stroke();
        g.fillStyle = '#FFD60A';
        for (let i = 0; i < 6; i++) {
          g.beginPath();
          g.arc(48 + i * 32, 74, 7, 0, TAU);
          g.fill();
          g.stroke();
        }
      });
      this.ufo.scale.set(5, 2.5, 1);
      sceneSpr.add(this.ufo);
    }
    const fx = -Math.sin(yaw);
    const fz = -Math.cos(yaw);
    this.ufo.userData = {
      bx: me.x + fx * 18,
      bz: me.z + fz * 18,
      rx: Math.cos(yaw),
      rz: -Math.sin(yaw),
      t: 0
    };
    this.ufo.visible = true;
  }

  scamEl() {
    let el = $('scam');
    if (el) return el;
    const st = document.createElement('style');
    st.textContent = SCAM_CSS;
    document.head.append(st);
    el = document.createElement('div');
    el.id = 'scam';
    document.body.append(el);
    return el;
  }

  openScam(kind, sender) {
    const S = TRAP_TX.scam[kind];
    if (!S) return false;
    const isNt = S.mode === 'nt';

    const el = this.scamEl();
    const real = kind === 'unei' && this.uneiN++ > 0;
    el.textContent = '';
    el.className = 'on' + (isNt ? ' nt' : '');

    const bx = document.createElement('div');
    bx.className = 'bx';
    el.append(bx);
    const mk = (tag, cls, text) => {
      const e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text != null) e.textContent = text;
      return e;
    };

    let input = null;
    const ok = mk('button', 'ok', S.ok);
    ok.addEventListener('click', () => this.scamAnswer(true));
    if (isNt) {
      const app = mk('div', 'app');
      app.append(mk('i'), mk('span', null, S.app + ' ・ now'));
      bx.append(app, mk('div', 'hd', S.hd), mk('div', 'bd', S.bd));
      const row = mk('div', 'row');
      const no = mk('button', 'no2', S.no);
      no.addEventListener('click', () => this.scamAnswer(false));
      row.append(ok, no);
      bx.append(row);
      Music.se('info');
    } else {
      bx.append(mk('div', 'from', real ? S.from2 : S.from), mk('div', 'hd', real ? S.hd2 : S.hd));
      if (S.gift) {
        const g = mk('div', 'gift', S.gift);
        g.append(mk('small', null, S.giftSub));
        bx.append(g);
      }
  
      bx.append(mk('div', 'bd', real ? S.bd2 : S.bd));
      if (S.ph) {
        input = mk('input', 'in');
        input.placeholder = S.ph;
        input.maxLength = 40;
        input.addEventListener('keydown', e => {
          e.stopPropagation();
          if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) {
            e.preventDefault();
            this.scamAnswer(true);
          }
          if (e.key === 'Escape') this.scamAnswer(false);
        });
        bx.append(input);
      }
      bx.append(ok);
      const no = mk('button', 'no', S.no);
      no.addEventListener('click', () => this.scamAnswer(false));
      bx.append(no);
      if (S.gift)
        for (let i = 0; i < 26; i++) {
          const c = mk('i', 'cf');
          c.style.left = (Math.random() * 100) + '%';
          c.style.background = ['#E2231A', '#FFD60A', '#34C759', '#2b6fe0', '#ff6fb1'][i % 5];
          c.style.animationDuration = (1.6 + Math.random() * 1.8) + 's';
          c.style.animationDelay = (-Math.random() * 2) + 's';
          bx.append(c);
        }
      Music.se(S.gift ? 'win' : 'alarm');
    }
    this.scamOn = {
      kind,
      d: sender,
      t: 0,
      limit: isNt ? 11 : 16,
      input
    };
    if (sender) {
      sender.state = 'idle';
      sender.wait = 18;
    }
    return true;
  }

  scamAnswer(took) {
    const s = this.scamOn;
    if (!s) return;
    this.scamOn = null;
    const el = $('scam');
    if (el) {
      el.className = '';
      el.textContent = '';
    }

    const S = TRAP_TX.scam[s.kind];
    const d = s.d && !s.d.gone ? s.d : this.trapPick('near');
    if (took) {
      this.caught(d, s.kind === 'unei' ? 40 : 30, pick(S.caught), S.why);
    } else this.passed(d, pick(S.fail));
    GAME.apprCd = Math.max(GAME.apprCd, R(30, 45));
  }

  placeWorldTrap(kind, w) {
    const isWallet = kind === 'wallet';
    const isRoboCat = kind === 'robocat';
    const fx = -Math.sin(yaw),
      fz = -Math.cos(yaw),
      rx = Math.cos(yaw),
      rz = -Math.sin(yaw);
    const fd = isWallet ? 5 : isRoboCat ? 7 : 6.5;
    const sd = isWallet ? 1.0 : isRoboCat ? 2.2 : -1.4;
    const p = City.instance.nearest({
      x: me.x + fx * fd + rx * sd,
      z: me.z + fz * fd + rz * sd
    });
    if (!p || distance(p, me) < 1.6) return false;
    this.clear();
    const y0 = City.instance.heightAt(p.x, p.z) ?? 0;
    const g = new THREE.Group();
    g.position.set(p.x, y0, p.z);
    const bx = (w2, h, d2, col, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w2, h, d2), mat(col));
      m.position.set(x, y, z);
      g.add(m);
      return m;
    };
    let tgt = null;
    if (isRoboCat) {
      const r = this.roboCat.build(g);
      g.userData.cat = r;
      g.rotation.y = Math.atan2(me.x - p.x, me.z - p.z);
      const q = City.instance.nearest({ x: me.x + fx * 1.4, z: me.z + fz * 1.4 });
      tgt = q && distance(q, me) < 3 ? { x: q.x, z: q.z } : { x: me.x + fx * 1.4, z: me.z + fz * 1.4 };
    } else if (isWallet) {
      bx(0.36, 0.07, 0.25, 0x6B3F22, 0, 0.04, 0);
      bx(0.37, 0.02, 0.26, 0x3E2414, 0, 0.085, 0);
      bx(0.07, 0.03, 0.05, 0xE7C24A, 0.13, 0.1, 0);
      bx(0.2, 0.012, 0.13, 0xCFE8C4, -0.06, 0.1, -0.08);
      const sp = makeSprite(128, 128, c => {
        c.translate(64, 64);
        c.fillStyle = '#FFD60A';
        c.strokeStyle = '#111';
        c.lineWidth = 6;
        c.beginPath();
        for (let i = 0; i < 8; i++) {
          const r = i % 2 ? 14 : 52, a = i * Math.PI / 4;
          c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        c.closePath();
        c.fill();
        c.stroke();
      }, { depthTest: false });
      sp.scale.set(0.5, 0.5, 1);
      sp.position.set(0, 0.5, 0);
      g.add(sp);
      g.userData.spark = sp;
    } else {
      const cy = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.0, 8), mat(0xA9B2B8));
      cy.position.set(0, 1.0, 0);
      g.add(cy);
      const tex = textTex(512, 220, c => {
        c.fillStyle = '#1E5BD8';
        c.fillRect(0, 0, 512, 220);
        c.lineWidth = 14;
        c.strokeStyle = '#fff';
        c.strokeRect(10, 10, 492, 200);
        c.fillStyle = '#fff';
        c.font = 'bold 92px sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(TRAP_TX.toilet.sign, 256, 112, 470);
      });
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.82), new THREE.MeshBasicMaterial({
        map: tex,
        side: THREE.DoubleSide
      }));
      pl.position.set(0, 2.25, 0);
      g.add(pl);
      g.rotation.y = yaw;
      const q = City.instance.nearest({ x: p.x + rx * 5.5, z: p.z + rz * 5.5 });
      tgt = q && distance(q, p) > 3 ? { x: q.x, z: q.z } : { x: p.x + rx * 5.5, z: p.z + rz * 5.5 };
    }
    sceneSpr.add(g);
    this.obj = { kind, g, x: p.x, z: p.z, t: 0, w, tgt };
    w.state = 'idle';
    w.wait = 30;
    w.faceP = { x: p.x, z: p.z };
    if (isWallet) w.say(TRAP_TX.wallet.watch, 2.4);
    if (isRoboCat) w.faceP = { x: me.x, z: me.z };
    return true;
  }

  makeHardQ(kind) {
    if (kind === 'mul') {
      const a = randInt(1000, 9999), b = randInt(1000, 9999);
      return { kind, q: HQ.mul(a, b), ans: [String(a * b)], lim: 3 };
    }
    if (kind === 'pi') {
      const n = randInt(300, 999);
      return { kind, q: HQ.pi(n), ans: [piDigits()[n]], lim: 3, exact: true };
    }
    if (kind === 'factor') {
      const p = PRIMES3[randInt(0, PRIMES3.length - 1)];
      const q = PRIMES3[randInt(0, PRIMES3.length - 1)];
      return { kind, q: HQ.factor(p * q), ans: [String(Math.min(p, q)), String(Math.max(p, q))], lim: 3 };
    }
    if (kind === 'terms') {
      const n = randInt(31, 48);
      const c = HQ.clauses[randInt(0, HQ.clauses.length - 1)];
      const lines = [];
      for (let i = 1; i <= 60; i++) {
        const cl = i === n ? c : HQ.clauses[(i * 7) % HQ.clauses.length];
        lines.push(`Art. ${i} (${HQ.ctitle[i % HQ.ctitle.length]}) ` + cl[1]);
      }
      return { kind, q: HQ.terms(n), ans: [c[0]], lim: 3, terms: lines.join(' ') };
    }
    const K = HQ.kana;
    const tgt = K[0];
    let s = '', cnt = 0;
    for (let i = 0; i < 36; i++) {
      const ch = Math.random() < 0.18 ? tgt : K[randInt(1, K.length - 1)];
      if (ch === tgt) cnt++;
      s += ch;
    }
    return { kind, q: HQ.count(s), ans: [String(cnt)], lim: 2, exact: true };
  }

  hardCorrect(H, text) {
    const t = digitsOf(text);
    if (H.kind === 'terms') return text.includes(H.ans[0]);
    if (H.exact) {
      const m = t.match(/\d+/);
      return !!m && m[0] === H.ans[0];
    }
    return H.ans.every(a => t.includes(a));
  }

  termsEl() {
    let el = $('dTerms');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'dTerms';
    el.style.cssText = 'display:none;max-height:64px;overflow:hidden;font:9px/1.25 system-ui,sans-serif;color:#666;background:#f4f4f4;border:2px solid #111;border-radius:8px;padding:5px 7px;margin:2px 0 8px;user-select:none;-webkit-user-select:none';
    $('dQ').after(el);
    return el;
  }

  dlgClose() {
    const el = $('dTerms');
    if (el) el.style.display = 'none';
  }

  dlgTrapReply(d, line, keep, hint) {
    d.say(line, 3.4);
    if (!dlg || GAME.dlg.npc !== d) return;
    if (keep) {
      GAME.dlg.turn = 1;
      GAME.dlg.probe = false;
      GAME.dlg.judging = false;
      GAME.dlg.t = 0;
      GAME.dlg.limit = keep;
      GAME.dlg.hardHint = false;
      $('dQ').textContent = line + (GAME.dlg.hardQ ? ' ' + GAME.dlg.q.q : '');
      $('dHint').textContent = hint || '';
      dialog.classList.add('reply');
      $('dBar').style.visibility = '';
      this.resetSendInput(TX.free.ph2);
      this.focusInput();
      return;
    }
    $('dFree').style.display = 'none';
    $('dBar').style.visibility = 'hidden';
    $('dQ').textContent = line;
    $('dHint').textContent = hint || '';
    dialog.classList.add('reply');
    setTimeout(() => {
      dialog.classList.remove('reply');
      $('dBar').style.visibility = '';
      $('dHint').textContent = '';
      if (dlg && GAME.dlg.npc === d) this.closeDialog();
    }, CONFIG.MANUAL ? 0 : (hint ? 4200 : 2800));
  }

  free(text, d, q) {
    if (!dlg || GAME.dlg.bait || GAME.phase !== 'play') return false;
    const E = TRAP_TX.esc;
    const k = escType(text);
    const H = GAME.dlg.hardQ;
    if (k) {
      const n = this.escUsed[k] || 0;
      this.escUsed[k] = n + 1;
      this.playLog.add('ask', {
        by: d.name,
        q: q.q,
        a: text,
        esc: k,
        n: n + 1
      });
      if (n === 0) {
        GAME.fooled++;
        addSus(-3);
        d.adjustTrust(4);
        d.susMe = Math.max(0, (d.susMe || 0) - 10);
        Music.se('ok');
        if (k === 'wait') {
          this.spinOn(6);
          for (const o of npcs.filter(o => o !== d && o.freeTalker && distance(o, me) < 9).slice(0, 4)) {
            o.state = 'idle';
            o.wait = 6;
            o.faceP = { x: me.x, z: me.z };
            o.say(pick(E.wait.crowd), 2.6);
          }
          this.dlgTrapReply(d, pick(E.wait.ok), H ? 14 : 20, '');
          return true;
        }
        this.dlgTrapReply(d, pick(E[k].ok));
        return true;
      }
      if (n === 1) {
        addSus(6, E.why, d, true);
        Music.se('info');
        this.dlgTrapReply(d, E[k].counter, 15, STRICT_TX.hint);
        return true;
      }
      this.caughtDlg(d, 22, pick(E.copy), E.why);
      return true;
    }
    if (H) {
      const sec = Math.max(0.1, (performance.now() - H.t0) / 1000);
      const ok = this.hardCorrect(H, text);
      this.playLog.add('ask', {
        by: d.name,
        q: q.q,
        a: text,
        hard: H.kind,
        ok,
        sec: +sec.toFixed(1)
      });
      if (ok && sec <= H.lim + 0.5) {
        GAME.fooled++;
        addSus(-8);
        d.adjustTrust(10);
        this.dlgTrapReply(d, pick(HQ.ok));
        return true;
      }
      if (ok) {
        addSus(8, HQ.why, d);
        d.adjustTrust(-3);
        this.dlgTrapReply(d, pick(HQ.slow(sec.toFixed(1))));
        return true;
      }
      this.caughtDlg(d, 18, pick(HQ.bad), HQ.why, true);
      return true;
    }
    return false;
  }

  caughtDlg(d, v, line, why, hint) {
    addSus(v, why, d);
    d.adjustTrust(-8);
    d.susMe = Math.max(d.susMe || 0, 40);
    Music.se('bad');
    const h = hint && !this.escHintShown ? (this.escHintShown = true, HQ.escHint) : '';
    this.dlgTrapReply(d, line, 0, h);
  }

  hardTimeout() {
    if (!dlg) return;
    const d = GAME.dlg.npc;
    this.closeDialog();
    d.say(pick(HQ.late), 3.2);
    addSus(18, HQ.why, d);
    d.susMe = Math.max(d.susMe || 0, 40);
    if (!this.escHintShown) {
      this.escHintShown = true;
      setTimeout(() => toast(HQ.escHint, 4.5), 3600);
    }
  }

  spinOn(sec) {
    if (!this.spinSpr) {
      this.spinSpr = makeSprite(128, 128, g => {
        g.lineWidth = 13;
        g.lineCap = 'round';
        for (let i = 0; i < 12; i++) {
          const a = i / 12 * TAU;
          g.strokeStyle = `rgba(17,17,17,${0.12 + 0.88 * i / 11})`;
          g.beginPath();
          g.moveTo(64 + Math.cos(a) * 28, 64 + Math.sin(a) * 28);
          g.lineTo(64 + Math.cos(a) * 50, 64 + Math.sin(a) * 50);
          g.stroke();
        }
      }, { depthTest: false });
      this.spinSpr.scale.set(0.75, 0.75, 1);
      sceneSpr.add(this.spinSpr);
    }
    this.spinSpr.visible = true;
    this.spinT = sec;
  }

  openDialog(d) {
    relNote(d, 'asked');
    let q;
    if (d.bait) {
      const B = TX.bait;
      const S = d.baitIdx != null && BAIT_SCRIPTS[d.baitIdx] ? BAIT_SCRIPTS[d.baitIdx] : pickItem([...B.q.map(x => ({ q: x })), ...BAIT_SCRIPTS], 'bait');
      d.baitIdx = null;
      q = {
        qi: 'bait',
        q: S.q,
        a: [
          { t: S.ai || B.ai },
          { t: (S.hu || B.hu)[0] },
          { t: (S.hu || B.hu)[1] }
        ],
        bs: S
      };
    } else if (d.trapQ) {
      const H = this.makeHardQ(d.trapQ);
      d.trapQ = null;
      q = {
        qi: 'hard',
        q: H.q,
        a: [
          { t: HQ.aiEx },
          { t: HQ.wrong[0], s: 18, why: HQ.why },
          { t: HQ.wrong[1], s: 18, why: HQ.why }
        ],
        hard: H
      };
    } else if (GAME.special && (GAME.special.type !== 'dup' || GAME.special.npc === d)) {
      q = GAME.special.type === 'dup' ? Q_DUP(me.name) : Q_UNKNOWN(me.name);
      GAME.special = null;
    } else if ((d.susMe || 0) >= 25) {
      const pool = HARD_Q.filter(i => !this.usedQ.includes(i));
      const i = (pool.length ? pick(pool) : pick(HARD_Q));
      this.usedQ.push(i);
      q = QUESTIONS[i];
    } else {
      if (this.usedQ.length >= QUESTIONS.length) this.usedQ = [];
      let i;
      do {
        i = Math.floor(rnd() * QUESTIONS.length);
      } while (this.usedQ.includes(i));
      this.usedQ.push(i);
      q = QUESTIONS[i];
    }

    const hard = (d.susMe || 0) >= 25 && !!d.rumorFrom;
    const FREE = CONFIG.FREE_MODE;
    GAME.dlg = {
      npc: d,
      q,
      t: 0,
      limit: FREE ? (hard ? 22 : 30) : 10,
      free: FREE,
      judging: false,
      hard,
      bait: !!d.bait
    };
    GAME.asked++;
    let pre = '';
    const skipCorrect = $('dSkipCorrect');
    skipCorrect.style.display = q.hard ? 'block' : 'none';
    skipCorrect.onclick = skipTrapCorrect;
    if (q.hard) {
      GAME.dlg.hardQ = q.hard;
      q.hard.t0 = performance.now();
      GAME.dlg.limit = FREE ? 14 : 8;
      if (q.hard.terms) {
        const el = this.termsEl();
        el.textContent = q.hard.terms;
        el.style.display = 'block';
      }
    }
    if (!d.bait && !hard && !q.hard && heard.spy === undefined) {
      pre = pick(TX.rumor.spyAsk);
      hearRumor('spy', d.name);
    }
    setTagEl($('dTag'), d.name, d.fam);
    $('dQ').textContent = !d.bait && hard ? pick(TX.rumorIntro).replace('{n}', d.rumorFrom) + ' ' + q.q : pre + q.q;
    const box = $('dChoices');
    box.textContent = '';
    if (FREE_MODE) {
      box.style.display = 'none';
      $('dFree').style.display = 'flex';
      this.resetSendInput(TX.free.ph);
      this.focusInput();
    } else {
      box.style.display = '';
      $('dFree').style.display = 'none';
      const ch = shuffle(q.a.map((c, i) => ({ ...c, ai: i === 0 })), rnd);
      ch.push({ t: TX.humanChoice, out: true });
      GAME.dlg.ch = ch;
      ch.forEach((c, i) => {
        const b = document.createElement('button');
        b.className = 'ch' + (c.out ? ' hu' : '');
        const n = document.createElement('b');
        n.textContent = i + 1;
        const s = document.createElement('span');
        s.textContent = c.t;
        b.append(n, s);
        b.addEventListener('click', () => this.answer(i));
        box.append(b);
      });
    }
    dialog.style.display = 'block';
    d.anim = 'talk';
    d.moving = 0;
  }
}