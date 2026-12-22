import { clamp } from '../utils/MathUtils.js';
import { pick as _pick } from '../utils/Random.js';

const params = new URLSearchParams(location.search);

const BGM_STYLES = ['blues', 'shuffle', 'night', 'slowburn', 'pulse'];
const BGM_BPM = Object.freeze({
  blues: 82,
  shuffle: 88,
  night: 74,
  slowburn: 78,
  pulse: 86
});

let BGM = null;
export function reqBGM(seed) {
  if (BGM !== null) return;
  const sd = seed >>> 0;
  const requested = params.get('bgm');
  BGM = {
    style: BGM_STYLES.includes(requested) ? requested : BGM_STYLES[sd % BGM_STYLES.length],
    key: ((sd >>> 5) % 5) - 2,
    seed: (sd % 2147483645) + 1
  };
}

const ALT_E8 = 60 / 82 / 2;
const FORM = ['intro', 'theme', 'theme2', 'solo', 'down'];
const LEVELS = { intro: 0.7, theme: 1, theme2: 1, stop: 1, solo: 1.08, down: 0.62 };
const PROG_BASE = [
  [40, 'm'], [40, 'm'], [40, 'm'], [40, 'm'],
  [45, 'm'], [45, 'm'],
  [40, 'm'], [40, 'm'],
  [47, '7'], [45, 'm'], [40, 'm'], [47, '7']
];
const SLOWBURN_PROG = [
  [0, 'm'], [0, 'm'], [5, 'm'], [5, 'm'],
  [8, 'M'], [7, '7'], [0, 'm'], [7, '7']
];
const BASS_MINOR = [0, null, null, 0, 3, null, 5, null];
const BASS_DOMINANT = [0, null, null, 0, 4, null, 5, null];
const SCALE_BASE = [64, 67, 69, 70, 71, 74, 76, 79];
const BLUES_SCALE = [0, 3, 5, 7, 10];
const RHYTHMS = [
  [0, 2, 3, 6, 10],
  [0, 3, 4, 8, 11],
  [1, 2, 4, 8, 10],
  [0, 2, 5, 8],
  [0, 3, 6, 9, 12],
  [2, 3, 5, 8, 11]
];
const FUN_PROG = [
  [43, 'M'], [43, 'M'], [40, 'm'], [40, 'm'],
  [36, 'M'], [36, 'M'], [38, 'M'], [38, 'M']
];
const LOUNGE_PROG = [
  [40, 'm7'], [45, '7'], [38, 'M7'], [43, 'M7']
];
const CHORDS = {
  m: [0, 3, 7],
  M: [0, 4, 7],
  m7: [0, 3, 7, 10],
  7: [0, 4, 7, 10],
  M7: [0, 4, 7, 11],
  m9: [0, 3, 7, 10, 14],
  m7b5: [0, 3, 6, 10]
};
const BATTLE_ROOT = 45;
const BATTLE_PROG = {
  showdown: [0, 8, 3, 10],
  finale: [0, 8, 10, 7]
};
const BATTLE_MELODY = {
  showdown: [
    [12, null, 10, 12, null, 15, 14, 12],
    [10, null, 8, 7, null, 8, 10, null],
    [7, null, 8, 10, null, 12, 15, 17],
    [15, 14, 12, null, 10, null, 7, null]
  ],
  finale: [
    [12, 12, 15, null, 17, 15, 12, null],
    [20, null, 19, 17, null, 15, 17, null],
    [19, null, 17, 15, null, 14, 15, 17],
    [19, 17, 15, 14, 11, null, 14, null]
  ]
};
const ALT_HANDLERS = {
  tense: 'tense',
  danger: 'danger',
  fun: 'fun',
  lounge: 'lounge',
  broadcast: 'broadcast',
  update: 'update',
  alert: 'alert',
  finale: 'battle',
  showdown: 'battle',
  fight: 'fight'
};
const STYLE_HANDLERS = {
  shuffle: 'shuffle',
  night: 'night',
  slowburn: 'slowburn',
  pulse: 'pulse'
};

const triad = root => [root + 12, root + 15, root + 19];
const seventh = root => [root + 12, root + 16, root + 19, root + 22];
const chordFor = (root, quality) => (quality === '7' ? seventh(root) : triad(root));

function sectionAt(bar, length) {
  const inBar = bar % length;
  return {
    name: FORM[Math.floor(bar / length) % FORM.length],
    inB: inBar,
    last: inBar === length - 1,
    clen: length
  };
}

export default class Music {
  constructor(sound, style = BGM.style, key = BGM.key, seed = BGM.seed) {
    this.sound = sound;
    this.style = style;
    this.key = key;
    this.seed = seed;
    this.mainE8 = 60 / BGM_BPM[style] / 2;
    this.E8 = this.mainE8;
    this.prog = PROG_BASE.map(([root, quality]) => [root + key, quality]);
    this.scale = SCALE_BASE.map(m => m + key);
    this.base = style === 'pulse' ? 0.42 : 0.5;
    this.phrase = [];
    this.lift = 0;
    this.cur = 'intro';
    this.mode = 'main';
    this.pending = null;
    this.motif = this.createMotif();
  }

  random() {
    this.seed = (this.seed * 16807) % 2147483647;
    return this.seed / 2147483647;
  }

  createMotif() {
    const pick = () => _pick(RHYTHMS);
    const a = this.createPhrase(pick(), 3 + Math.floor(this.random() * 3));
    const b = this.createPhrase(pick(), 4 + Math.floor(this.random() * 3));
    const last = a.length - 1;
    const a2 = a.map((note, j) => {
      if (j === last - 1) return [note[0], Math.max(0, note[1] - 1), note[2]];
      if (j === last) return [note[0], note[1] >= 3 ? 5 : 0, 5];
      return note;
    });
    return [a, a2, b, a];
  }

  createPhrase(rhythm, start) {
    const steps = [-2, -1, -1, 1, 1, 2, 0];
    let k = start;
    return rhythm.map((pos, j) => {
      if (j) k = clamp(k + _pick(steps), 0, 7);
      const next = j + 1 < rhythm.length ? rhythm[j + 1] : 16;
      return [pos, k, Math.min(next - pos, 5)];
    });
  }

  applySection(S, e, t) {
    this.sound.setLevel(this.base * LEVELS[S.name], t);
    this.sound.clearMute();
    this.lift = S.name === 'solo' ? 2 : 0;
    if (S.name === 'intro') {
      this.sound.mute.s = 1;
      if (S.inB < 4) this.sound.mute.k = 1;
    }
    if (S.name === 'stop' && S.inB < S.clen - 4) this.sound.clearMute(e !== 0 ? 1 : 0);
    if (S.name === 'down') {
      this.sound.mute.s = 1;
      if (e !== 0 && e !== 4) this.sound.mute.k = 1;
    }
  }

  improv(bar, e) {
    if (e === 0 && bar % 2 === 0) this.phrase = this.makePhrase(1 + Math.floor(this.random() * 4), n => n * 3, 0.35);
    const local = (bar % 2) * 8 + e;
    return this.phrase.filter(x => x[0] === local);
  }

  makePhrase(start, basePos, jitter, firstOffset = 0) {
    const phrase = [];
    let k = start;
    for (let n = 0; n < 5; n++) {
      const pos = firstOffset + basePos(n) + (this.random() < jitter ? 1 : 0);
      k = clamp(k + Math.floor(this.random() * 3) - 1, 0, this.scale.length - 1);
      phrase.push([pos, this.scale[k], this.random() < 0.4 ? 3 : 1.6]);
    }
    return phrase;
  }

  soloPlay(t, m, len) {
    if (['blues', 'shuffle', 'slowburn'].includes(this.style)) this.sound.tone(t, m, len * 0.95, 0.034, 'square', 6, 1500);
    else this.sound.lead(t, m, len, 0.07);
  }

  solo(tt, bar, e) {
    for (const [, m, l] of this.improv(bar, e)) this.soloPlay(tt, m + this.lift, this.E8 * l);
  }

  shuffle(t, tt, e, root, q) {
    const { E8 } = this;
    if (e === 0 || e === 4) this.sound.kick(t, 0.85);
    if (e === 7) this.sound.kick(tt, 0.4);
    if (e === 2 || e === 6) this.sound.snare(t, 0.26);
    this.sound.hat(tt, e % 2 ? 0.05 : 0.07);
    if (e % 2 === 0) this.sound.bass(t, root + (q === '7' ? [0, 4, 7, 10] : [0, 3, 5, 7])[e / 2], E8 * 1.6);
    if (e === 0) this.sound.pad(t, chordFor(root, q), E8 * 8);
  }

  night(t, tt, e, root, q, third) {
    const { E8 } = this;
    if (e === 0) this.sound.kick(t, 0.8);
    if (e === 5) this.sound.kick(tt, 0.35);
    if (e === 4) this.sound.rim(t, 0.12, 1500);
    if (e % 2) this.sound.hat(tt, 0.035);
    const offset = { 0: 0, 3: 0, 4: 12, 6: 10 }[e];
    if (offset !== undefined) this.sound.bass(e === 3 ? tt : t, root + offset, E8 * (e === 0 ? 2.4 : 1.2));
    if (e === 0) this.sound.drone(t, [root + 12, root + 12 + third, root + 19], E8 * 8, 0.04, 520 + this.sound.tension * 900);
  }

  slowburn(t, tt, e, root, q, third) {
    const { E8 } = this;
    if (e === 0 || e === 4) this.sound.kick(t, 0.85);
    if (e === 2 || e === 6) this.sound.snare(t, 0.3);
    this.sound.hat(t, e % 2 ? 0.04 : 0.065);
    const offset = (q === '7' ? BASS_DOMINANT : BASS_MINOR)[e];
    if (offset !== null) this.sound.bass(t, root + offset, E8 * (e === 0 ? 2.6 : 1.6));
    const arpeggio = [0, 7, 12, third + 12, 7, 12, third + 12, 19];
    this.sound.pluck(t, root + 24 + arpeggio[e], E8 * 1.6, 0.03, 'triangle');
    if (e === 0) this.sound.pad(t, [root + 12, root + 12 + third, root + 19], E8 * 8);
  }

  pulse(t, tt, e, root, q) {
    const { E8 } = this;
    if (e === 0 || e === 4) this.sound.kick(t, 0.85);
    if (e === 2 || e === 6) {
      this.sound.snare(t, 0.22);
      this.sound.clap(t, 0.1);
    }
    this.sound.hat(t, e % 2 ? 0.035 : 0.06);
    this.sound.bass(t, root + (e === 7 ? 12 : 0), E8 * 0.75);
    if (e === 0) this.sound.pad(t, chordFor(root, q), E8 * 8);
  }

  theme(S, bar, e, t, tt) {
    if (S.name === 'intro' || (S.name === 'down' && bar % 8 >= 4) || bar % 4 >= 2) return;
    const segment = this.motif[Math.floor(bar / 4) % 4];
    const local = (bar % 4) * 8 + e;
    for (const [pos, k, l] of segment) {
      if (pos !== local) continue;
      const m = 64 + this.key + this.lift + 12 * Math.floor(k / 5) + BLUES_SCALE[k % 5];
      const len = this.E8 * l;
      if (S.name === 'theme2') this.sound.pluck(t, m - 12, len, 0.025, 'triangle');
      if (this.style === 'night') this.sound.tone(tt, m - 12, len * 1.1, 0.07, 'triangle', 14, 2200, 120);
      else if (this.style === 'pulse') this.sound.tone(t, m, len * 0.95, 0.03, 'square', 6, 1500);
      else this.sound.lead(tt, m, len, 0.07);
    }
  }

  mainStyle(i, t, e, S) {
    const bar = Math.floor(i / 8);
    const slow = this.style === 'slowburn';
    const [root0, q] = slow ? [40 + this.key + SLOWBURN_PROG[bar % 8][0], SLOWBURN_PROG[bar % 8][1]] : this.prog[bar % 12];
    const root = root0 + this.lift;
    const third = q === 'm' ? 3 : 4;
    const swings = (this.style === 'shuffle' || this.style === 'night') && e % 2;
    const tt = t + (swings ? this.E8 * 0.3 : 0);
    this[STYLE_HANDLERS[this.style]](t, tt, e, root, q, third);
    if (S.name === 'stop' || S.name === 'solo') {
      this.solo(tt, bar, e);
      return;
    }
    this.theme(S, bar, e, t, tt);
  }

  blues(i, t, S) {
    const { E8 } = this;
    const B = Math.floor(i / 8);
    const e = i % 8;
    const bar = B % 12;
    const [root0, q] = this.prog[bar];
    const root = root0 + this.lift;
    const tt = t + (e % 2 ? E8 * 0.18 : 0);
    if (e === 0 || e === 4) this.sound.kick(t);
    if (e === 2 || e === 6) this.sound.snare(t);
    this.sound.hat(tt, (e % 2 ? 0.045 : 0.075) * (1 + this.sound.tension * 1.2));
    const offset = (q === '7' ? BASS_DOMINANT : BASS_MINOR)[e];
    if (offset !== null) this.sound.bass(tt, root + offset, E8 * (e === 0 ? 2.6 : 1.6));
    if (e === 0) this.sound.pad(t, chordFor(root, q), E8 * 8);
    if (S.name === 'stop' || S.name === 'solo') {
      this.solo(tt, B, e);
      return;
    }
    if (S.name === 'intro' || (S.name === 'down' && B % 8 >= 4)) return;
    if (e === 0 && bar % 4 === 0) this.phrase = this.makePhrase(Math.floor(this.random() * 4), n => n * 2, 0.3, 2);
    if (bar % 4 >= 2) return;
    const local = (bar % 4) * 8 + e;
    for (const [pos, m, l] of this.phrase) {
      if (pos !== local) continue;
      this.sound.lead(tt, m + this.lift, E8 * l);
      if (S.name === 'theme2') this.sound.pluck(tt, m + this.lift - 12, E8 * l, 0.025, 'triangle');
    }
  }

  tense(i, t, e, bar, root) {
    const { E8 } = this;
    if (e === 0 || e === 3 || e === 4) this.sound.kick(t);
    if (e === 4) this.sound.snare(t, 0.22);
    this.sound.hat(t, 0.07 + this.sound.tension * 0.05);
    this.sound.hat(t + E8 / 2, 0.035);
    this.sound.bass(t, root + (e === 4 ? 12 : 0), E8 * 0.8);
    if (e === 0) this.sound.drone(t, [root + 12, root + 15, root + 18], E8 * 8, 0.032, 520);
    if (e % 2 === 0) this.sound.pluck(t, root + 24 + (e % 4 ? 1 : 0), E8 * 0.9, 0.045, 'square');
  }

  danger(i, t, e, bar, root) {
    const { E8 } = this;
    this.sound.kick(t);
    if (e === 0 || e === 4) this.sound.kick(t + E8 * 0.33);
    if (e === 2 || e === 6) this.sound.snare(t, 0.34);
    this.sound.hat(t, 0.09);
    this.sound.hat(t + E8 / 2, 0.06);
    this.sound.bass(t, root + (e % 2 ? 0 : 12), E8 * 0.7);
    if (e === 0) this.sound.drone(t, [root + 12, root + 18], E8 * 8, 0.04, 700);
    if (e === 0 && bar % 2 === 0) this.sound.siren(t, root + 31, root + 36, E8 * 4, 0.035);
  }

  fun(i, t, e) {
    const { E8 } = this;
    const [root, quality] = FUN_PROG[Math.floor(i / 8) % 8];
    const chord = CHORDS[quality];
    if (e === 0 || e === 4) this.sound.kick(t);
    if (e === 2 || e === 6) this.sound.clap(t);
    if (e % 2) this.sound.hat(t, 0.06);
    const offset = [0, null, null, 7, 12, null, 7, null][e];
    if (offset !== null) this.sound.bass(t, root + offset, E8 * 0.9);
    this.sound.pluck(t, root + 24 + chord[e % chord.length] + (e >= 4 ? 12 : 0), E8 * 0.8, 0.05);
    if (e === 0) this.sound.pad(t, chord.map(x => root + 12 + x), E8 * 8);
  }

  lounge(i, t, e) {
    const { E8 } = this;
    const [root, quality] = LOUNGE_PROG[Math.floor(i / 16) % 4];
    const chord = CHORDS[quality];
    const swing = e % 2 ? E8 * 0.33 : 0;
    const beat = i % 16;
    if (e === 0) this.sound.kick(t);
    if (e === 4) this.sound.rim(t, 0.12, 1400);
    this.sound.hat(t + swing, e % 2 ? 0.025 : 0.04);
    if (e % 2 === 0) this.sound.bass(t, root + [0, chord[1], chord[2], chord[3] || 12][e / 2], E8 * 1.7);
    if (beat === 0 || beat === 3 || beat === 10) this.sound.epiano(t + swing, chord.map(x => root + 24 + x), E8 * 2.4);
  }

  broadcast(i, t, e) {
    const { E8 } = this;
    if (e === 0) {
      this.sound.kick(t);
      this.sound.drone(t, [28, 35, 40], E8 * 8, 0.075, 360);
    }
    if (e % 2 === 0) this.sound.rim(t, 0.2, e % 4 ? 1200 : 1700);
    if (e === 6 || e === 7) this.sound.snare(t, 0.12);
  }

  update(i, t, e, bar) {
    const { E8 } = this;
    if (e % 2 === 0) this.sound.kick(t);
    if (e % 2) this.sound.hat(t, 0.08);
    if (e === 2 || e === 6) this.sound.clap(t, 0.2);
    this.sound.bass(t, 40 + (e % 2 ? 12 : 0), E8 * 0.6);
    this.sound.pluck(t, 64 + [0, 3, 7, 10, 12, 10, 7, 3][e] + (bar % 2) * 2, E8 * 0.7, 0.05, 'sawtooth');
  }

  alert(i, t, e, bar, root) {
    const { E8 } = this;
    this.sound.kick(t);
    if (e % 2) this.sound.kick(t + E8 * 0.5);
    if (e === 2 || e === 6) this.sound.snare(t, 0.36);
    this.sound.hat(t, 0.1);
    this.sound.hat(t + E8 / 2, 0.07);
    this.sound.bass(t, root + (e % 2 ? 12 : 0), E8 * 0.5);
    if (e === 0) {
      this.sound.siren(t, root + 36, root + 43, E8 * 8, 0.05);
      this.sound.drone(t, [root + 12, root + 13], E8 * 8, 0.035, 900);
    }
    if (e % 4 === 0) this.sound.pluck(t, root + 43 + (e === 4 ? 0 : 5), E8 * 1.6, 0.05, 'square');
  }

  battle(i, t, e, bar) {
    const { E8 } = this;
    const fin = this.mode === 'finale';
    const b4 = bar % 4;
    const progression = BATTLE_PROG[this.mode];
    const ch = BATTLE_ROOT + progression[b4];
    const majorThird = progression[b4] === 3 || progression[b4] === 8 || progression[b4] === 10;
    const third = fin && b4 === 3 ? 4 : majorThird ? 4 : 3;

    this.sound.kick(t);
    if (fin && (e === 3 || e === 7)) this.sound.kick(t + E8 * 0.5);
    if (e === 2 || e === 6) {
      this.sound.snare(t, fin ? 0.4 : 0.3);
      this.sound.clap(t, 0.2);
    }
    if (b4 === 3 && e >= 6) {
      this.sound.snare(t + E8 * 0.5, 0.22);
      if (fin) this.sound.snare(t + E8 * 0.25, 0.16);
    }
    this.sound.hat(t, 0.045);
    this.sound.hat(t + E8 / 2, fin ? 0.11 : 0.09);

    this.sound.bass(t, ch - 12 + (e % 2 ? 12 : 0), E8 * 0.45);
    if (fin) this.sound.bass(t + E8 * 0.5, ch - 12 + (e % 2 ? 0 : 12), E8 * 0.3);

    if (e === 0) this.sound.pad(t, [ch + 12, ch + 12 + third, ch + 19], E8 * 8);
    if (e === 0 || e === 3 || e === 6) {
      for (const x of [0, third, 7]) this.sound.pluck(t, ch + 24 + x, E8 * 0.5, fin ? 0.03 : 0.025, 'sawtooth');
    }

    const row = BATTLE_MELODY[this.mode][b4];
    const m = row[e];
    if (m !== null) {
      let k = e + 1;
      while (k < 8 && row[k] === null) k++;
      const len = E8 * (k - e) * 0.92;
      const base = BATTLE_ROOT + 24;
      this.sound.lead(t, base + m, len, fin ? 0.06 : 0.055);
      if (fin) this.sound.pluck(t, base + m - 12, len, 0.035, 'square');
    }
    if (fin && e === 0 && bar % 8 === 0) this.sound.bell(t, BATTLE_ROOT + 36, 0.08, 1.6);
    if (!fin && e === 0 && bar % 8 === 4) this.sound.bell(t, BATTLE_ROOT + 36 + 7, 0.05, 1.2);
  }

  fight(i, t, e, bar, root) {
    const { E8 } = this;
    this.sound.kick(t);
    if (e === 2 || e === 6) this.sound.snare(t, 0.38);
    if (e === 7) this.sound.snare(t, 0.15);
    this.sound.hat(t, 0.08);
    this.sound.hat(t + E8 / 2, 0.05);
    this.sound.bass(t, root + (e === 3 || e === 7 ? 12 : 0), E8 * 0.6);
    if (e === 0 || e === 3 || e === 6) {
      this.sound.pluck(t, root + 24 + (e === 3 ? 3 : e === 6 ? 5 : 0), E8 * 0.6, 0.06, 'sawtooth');
    }
  }

  alt(i, t, e) {
    const bar = Math.floor(i / 8) % 12;
    const [root] = this.prog[bar];
    const handler = ALT_HANDLERS[this.mode];
    if (handler) this[handler](i, t, e, bar, root);
  }

  setMode(m) {
    if (m !== this.mode && m !== this.pending) this.pending = m;
  }

  getMode() {
    return this.mode;
  }

  step() {
    return this.E8;
  }

  section() {
    return this.cur;
  }

  schedule(i, t) {
    const length = this.style === 'slowburn' ? 8 : 12;
    this.cur = this.mode === 'main' ? sectionAt(Math.floor(i / 8), length).name : this.mode;

    if (i % 8 === 0 && this.pending) {
      this.mode = this.pending;
      this.pending = null;
      this.E8 = this.mode === 'main' ? this.mainE8 : ALT_E8;
    }

    if (this.mode !== 'main') {
      this.sound.clearMute();
      this.lift = 0;
      this.sound.setLevel(0.5, t);
      this.alt(i, t, i % 8);
      return;
    }

    const e = i % 8;
    const S = sectionAt(Math.floor(i / 8), length);
    this.applySection(S, e, t);

    if (S.last && e >= 5 && S.name !== 'stop') {
      const previous = this.sound.mute.s;
      this.sound.mute.s = 0;
      this.sound.snare(t + this.E8 * 0.5, 0.1 + (e - 5) * 0.05);
      this.sound.mute.s = previous;
    }

    if (this.style === 'blues') this.blues(i, t, S);
    else this.mainStyle(i, t, e, S);
  }
}