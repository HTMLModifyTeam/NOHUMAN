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

const MIN_LEVEL = 0.0001;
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
const FANFARE_NOTES = [
  [0, 67, 0.1],
  [0.14, 67, 0.1],
  [0.28, 67, 0.1],
  [0.42, 72, 0.48],
  [0.96, 67, 0.12],
  [1.1, 72, 0.12],
  [1.24, 76, 0.52],
  [1.82, 74, 0.12],
  [1.96, 76, 0.12],
  [2.1, 77, 0.12],
  [2.24, 79, 1.6]
];
const ALT_HANDLERS = {
  tense: 'playTense',
  danger: 'playDanger',
  fun: 'playFun',
  lounge: 'playLounge',
  broadcast: 'playBroadcast',
  update: 'playUpdate',
  alert: 'playAlert',
  finale: 'playBattle',
  showdown: 'playBattle',
  fight: 'playFight'
};
const STYLE_HANDLERS = {
  shuffle: 'playShuffle',
  night: 'playNight',
  slowburn: 'playSlowburn',
  pulse: 'playPulse'
};

const mtof = m => 440 * 2 ** ((m - 69) / 12);
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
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

export default class Band {
  constructor(ctx, dest, style = BGM.style, key = BGM.key, seed = BGM.seed) {
    this.ctx = ctx;
    this.style = style;
    this.key = key;
    this.seed = seed;
    this.mainE8 = 60 / BGM_BPM[style] / 2;
    this.E8 = this.mainE8;
    this.prog = PROG_BASE.map(([root, quality]) => [root + key, quality]);
    this.scale = SCALE_BASE.map(m => m + key);
    this.base = style === 'pulse' ? 0.42 : 0.5;
    this.tension = 0;
    this.phrase = [];
    this.lift = 0;
    this.cur = 'intro';
    this.mode = 'main';
    this.pending = null;
    this.level = -1;
    this.mute = { k: 0, s: 0, h: 0, b: 0 };

    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -18;
    this.comp.ratio.value = 4;
    this.comp.connect(dest);

    this.master = ctx.createGain();
    this.master.gain.value = 0.5;
    this.master.connect(this.comp);

    this.sfx = ctx.createGain();
    this.sfx.gain.value = 2.6;
    this.sfx.connect(this.comp);

    this.rev = this.createReverb();
    this.noise = this.createNoise();
    this.motif = this.createMotif();
    this.effects = this.createEffects();
  }

  random() {
    this.seed = (this.seed * 16807) % 2147483647;
    return this.seed / 2147483647;
  }

  createReverb() {
    const { ctx } = this;
    const length = Math.floor(ctx.sampleRate * 2.4);
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const data = impulse.getChannelData(c);
      for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3.2;
    }
    const convolver = ctx.createConvolver();
    convolver.buffer = impulse;
    const gain = ctx.createGain();
    gain.gain.value = 0.32;
    convolver.connect(gain);
    gain.connect(this.master);
    return convolver;
  }

  createNoise() {
    const { ctx } = this;
    const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    return buffer;
  }

  createMotif() {
    const pick = () => RHYTHMS[Math.floor(this.random() * RHYTHMS.length)];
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
      if (j) k = clamp(k + steps[Math.floor(this.random() * steps.length)], 0, 7);
      const next = j + 1 < rhythm.length ? rhythm[j + 1] : 16;
      return [pos, k, Math.min(next - pos, 5)];
    });
  }

  createEffects() {
    const bell = (t, m, v, len) => this.bell(t, m, v, len);
    const blip = (...args) => this.blip(...args);
    return {
      rumor: t => {
        bell(t, 83, 0.09);
        bell(t + 0.16, 88, 0.08);
      },
      clue: t => [72, 76, 79, 84, 88].forEach((m, k) => bell(t + k * 0.07, m, 0.08, 0.9)),
      info: t => bell(t, 81, 0.07, 0.7),
      type: t => blip(t, 1180 + Math.random() * 140, 1100, 0.03, 0.032, 'square'),
      typeLo: t => blip(t, 560 + Math.random() * 70, 520, 0.04, 0.04, 'square'),
      pa: t => [79, 76, 72, 67].forEach((m, k) => bell(t + k * 0.22, m, 0.1, 1.2)),
      tick: t => blip(t, 1800, 1700, 0.04, 0.07, 'triangle'),
      beat: t => {
        blip(t, 1320, 1320, 0.12, 0.12, 'square');
        bell(t, 88, 0.06, 0.4);
      },
      ok: t => {
        blip(t, 660, 990, 0.12, 0.09);
        blip(t + 0.1, 990, 1320, 0.14, 0.08);
      },
      bad: t => blip(t, 300, 150, 0.32, 0.12, 'sawtooth'),
      win: t => {
        [72, 76, 79, 84].forEach((m, k) => blip(t + k * 0.09, mtof(m), mtof(m), 0.14, 0.11, 'square'));
        bell(t + 0.38, 91, 0.12, 1.2);
      },
      fanfare: t => {
        FANFARE_NOTES.forEach(([d, m, l]) => {
          blip(t + d, mtof(m), mtof(m), l, 0.13, 'square');
          blip(t + d, mtof(m - 12), mtof(m - 12), l, 0.08, 'sawtooth');
        });
        [60, 64, 67, 72].forEach(m => blip(t + 2.24, mtof(m), mtof(m), 1.6, 0.05, 'sawtooth'));
        [84, 88, 91, 96].forEach((m, k) => bell(t + 2.24 + k * 0.05, m, 0.11, 2.4));
      },
      boom: t => {
        blip(t, 140, 32, 1.1, 0.4, 'sawtooth');
        blip(t + 0.03, 90, 25, 1.4, 0.35, 'square');
        blip(t + 0.12, 60, 20, 1.6, 0.3, 'sawtooth');
      },
      alarm: t => {
        blip(t, 880, 880, 0.1, 0.09, 'square');
        blip(t + 0.14, 660, 660, 0.12, 0.09, 'square');
      },
      thud: t => {
        blip(t, 170, 42, 0.22, 0.42, 'square');
        blip(t, 95, 30, 0.28, 0.35, 'sine');
      },
      boing: t => {
        blip(t, 160, 760, 0.16, 0.12, 'triangle');
        blip(t + 0.15, 760, 240, 0.22, 0.1, 'triangle');
      },
      whoosh: t => this.sweep(t, 380, 2600, 1.6, 0.8, 0.06, 0.5, 0.8, 1.0),
      twinkle: t => [96, 100, 103, 108].forEach((m, k) => bell(t + k * 0.06, m, 0.1, 1.3)),
      expel: t => {
        this.sweep(t, 300, 3200, 2, 0.5, 0.05, 0.25, 0.5, 0.7);
        blip(t + 0.35, 523, 1047, 0.25, 0.07, 'triangle');
      }
    };
  }

  env(g, t, attack, peak, decay) {
    g.gain.setValueAtTime(MIN_LEVEL, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(MIN_LEVEL, t + attack + decay);
  }

  osc(type, freq, start, stop, detune = 0) {
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    if (detune) o.detune.value = detune;
    o.start(start);
    o.stop(stop);
    return o;
  }

  noiseSource(start, stop) {
    const s = this.ctx.createBufferSource();
    s.buffer = this.noise;
    s.start(start);
    s.stop(stop);
    return s;
  }

  filter(type, freq, q) {
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    if (q !== undefined) f.Q.value = q;
    return f;
  }

  send(g, { wet = false, bus = this.master } = {}) {
    g.connect(bus);
    if (wet) g.connect(this.rev);
  }

  sustain(g, t, len, peak, attack, hold) {
    g.gain.setValueAtTime(MIN_LEVEL, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.setValueAtTime(peak, t + hold);
    g.gain.exponentialRampToValueAtTime(MIN_LEVEL, t + len);
  }

  sweep(t, from, to, q, span, attack, peak, decay, stop) {
    const s = this.noiseSource(t, t + stop);
    const f = this.filter('bandpass', from, q);
    f.frequency.setValueAtTime(from, t);
    f.frequency.exponentialRampToValueAtTime(to, t + span);
    const g = this.ctx.createGain();
    this.env(g, t, attack, peak, decay);
    s.connect(f);
    f.connect(g);
    g.connect(this.sfx);
  }

  kick(t, v = 0.9) {
    if (this.mute.k) return;
    const o = this.osc('sine', 110, t, t + 0.4);
    const g = this.ctx.createGain();
    o.frequency.setValueAtTime(110, t);
    o.frequency.exponentialRampToValueAtTime(38, t + 0.16);
    this.env(g, t, 0.004, v, 0.32);
    o.connect(g);
    this.send(g);
  }

  snare(t, v = 0.3) {
    if (this.mute.s) return;
    const s = this.noiseSource(t, t + 0.3);
    const f = this.filter('bandpass', 1800, 0.7);
    const g = this.ctx.createGain();
    this.env(g, t, 0.002, v, 0.2);
    s.connect(f);
    f.connect(g);
    this.send(g, { wet: true });

    const o = this.osc('sine', 185, t, t + 0.15);
    const og = this.ctx.createGain();
    this.env(og, t, 0.002, v * 0.6, 0.09);
    o.connect(og);
    this.send(og);
  }

  hat(t, v) {
    if (this.mute.h) return;
    const s = this.noiseSource(t, t + 0.08);
    const f = this.filter('highpass', 7500);
    const g = this.ctx.createGain();
    this.env(g, t, 0.001, v, 0.045);
    s.connect(f);
    f.connect(g);
    this.send(g);
  }

  rim(t, v = 0.18, freq = 1700) {
    if (this.mute.s) return;
    const o = this.osc('triangle', freq, t, t + 0.08);
    const g = this.ctx.createGain();
    this.env(g, t, 0.001, v, 0.05);
    o.connect(g);
    this.send(g);
  }

  clap(t, v = 0.28) {
    if (this.mute.s) return;
    for (const d of [0, 0.012, 0.024]) {
      const s = this.noiseSource(t + d, t + d + 0.12);
      const f = this.filter('bandpass', 1300, 1.2);
      const g = this.ctx.createGain();
      this.env(g, t + d, 0.001, v, 0.08);
      s.connect(f);
      f.connect(g);
      this.send(g, { wet: true });
    }
  }

  bass(t, m, len) {
    if (this.mute.b) return;
    const f = this.filter('lowpass', 900, 5);
    f.frequency.setValueAtTime(900, t);
    f.frequency.exponentialRampToValueAtTime(260, t + 0.25);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(MIN_LEVEL, t);
    g.gain.exponentialRampToValueAtTime(0.42, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.18, t + 0.2);
    g.gain.exponentialRampToValueAtTime(MIN_LEVEL, t + len);
    for (const [type, detune, level] of [['sawtooth', 0, 1], ['sine', -1200, 0.9]]) {
      const o = this.osc(type, mtof(m), t, t + len + 0.05, detune);
      const og = this.ctx.createGain();
      og.gain.value = level;
      o.connect(og);
      og.connect(f);
    }
    f.connect(g);
    this.send(g);
  }

  pad(t, notes, len) {
    const f = this.filter('lowpass', 650 + this.tension * 1700, 1);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(MIN_LEVEL, t);
    g.gain.exponentialRampToValueAtTime(0.045, t + 0.6);
    g.gain.setValueAtTime(0.045, t + len - 0.5);
    g.gain.exponentialRampToValueAtTime(MIN_LEVEL, t + len + 0.3);
    for (const m of notes) {
      for (const detune of [-7, 7]) this.osc('sawtooth', mtof(m), t, t + len + 0.4, detune).connect(f);
    }
    f.connect(g);
    this.send(g, { wet: true });
  }

  drone(t, notes, len, v = 0.05, cut = 420) {
    const f = this.filter('lowpass', cut);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(MIN_LEVEL, t);
    g.gain.exponentialRampToValueAtTime(v, t + 0.4);
    g.gain.setValueAtTime(v, t + len - 0.3);
    g.gain.exponentialRampToValueAtTime(MIN_LEVEL, t + len + 0.2);
    for (const m of notes) {
      for (const detune of [-9, 9]) this.osc('sawtooth', mtof(m), t, t + len + 0.3, detune).connect(f);
    }
    f.connect(g);
    this.send(g, { wet: true });
  }

  vibrato(o, t, end, depth, rate, glide = 0, glideTime = 0.09) {
    const lfo = this.osc('sine', rate, t, end);
    const lg = this.ctx.createGain();
    lg.gain.value = depth;
    lfo.connect(lg);
    lg.connect(o.detune);
    if (glide) {
      o.detune.setValueAtTime(-glide, t);
      o.detune.linearRampToValueAtTime(0, t + glideTime);
    }
    return lfo;
  }

  lead(t, m, len, v = 0.07) {
    const end = t + len + 0.05;
    const o = this.osc('square', mtof(m), t, end);
    this.vibrato(o, t, end, 22, 5.2, 90);
    const f = this.filter('bandpass', 1300, 1.4);
    const g = this.ctx.createGain();
    this.sustain(g, t, len, v, 0.05, len * 0.7);
    o.connect(f);
    f.connect(g);
    this.send(g, { wet: true });
  }

  tone(t, m, len, v, type = 'sine', vib = 12, cut = 3000, glide = 0) {
    const end = t + len + 0.05;
    const o = this.osc(type, mtof(m), t, end);
    this.vibrato(o, t, end, vib, 5, glide, 0.14);
    const f = this.filter('lowpass', cut);
    const g = this.ctx.createGain();
    const attack = Math.min(0.04, len * 0.3);
    this.sustain(g, t, len, v, attack, Math.max(attack, len * 0.75));
    o.connect(f);
    f.connect(g);
    this.send(g, { wet: true });
  }

  pluck(t, m, len, v = 0.06, type = 'triangle') {
    const o = this.osc(type, mtof(m), t, t + len + 0.05);
    const g = this.ctx.createGain();
    this.env(g, t, 0.004, v, len);
    o.connect(g);
    this.send(g, { wet: true });
  }

  epiano(t, notes, len, v = 0.035) {
    for (const m of notes) {
      const g = this.ctx.createGain();
      const g2 = this.ctx.createGain();
      g2.gain.value = 0.25;
      const o = this.osc('sine', mtof(m), t, t + len + 0.1);
      const o2 = this.osc('sine', mtof(m) * 2.001, t, t + len + 0.1);
      o2.connect(g2);
      g2.connect(g);
      o.connect(g);
      this.env(g, t, 0.006, v, len);
      this.send(g, { wet: true });
    }
  }

  siren(t, m0, m1, len, v = 0.05) {
    const o = this.osc('square', mtof(m0), t, t + len + 0.05);
    const f = this.filter('lowpass', 1800);
    const g = this.ctx.createGain();
    o.frequency.setValueAtTime(mtof(m0), t);
    o.frequency.linearRampToValueAtTime(mtof(m1), t + len * 0.5);
    o.frequency.linearRampToValueAtTime(mtof(m0), t + len);
    this.sustain(g, t, len, v, 0.08, len - 0.1);
    o.connect(f);
    f.connect(g);
    this.send(g);
  }

  bell(t, m, v = 0.12, len = 1.1) {
    for (const [mul, level] of [[1, 1], [2.76, 0.35], [5.4, 0.12]]) {
      const o = this.osc('sine', mtof(m) * mul, t, t + len + 0.05);
      const g = this.ctx.createGain();
      this.env(g, t, 0.003, v * level, len / mul);
      o.connect(g);
      this.send(g, { wet: true, bus: this.sfx });
    }
  }

  blip(t, f0, f1, len, v = 0.1, type = 'square') {
    const o = this.osc(type, f0, t, t + len + 0.05);
    const g = this.ctx.createGain();
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(f1, t + len);
    this.env(g, t, 0.004, v, len);
    o.connect(g);
    this.send(g, { bus: this.sfx });
  }

  setLevel(v, t) {
    if (v === this.level) return;
    this.level = v;
    this.master.gain.setTargetAtTime(v, Math.max(t, this.ctx.currentTime), 1.2);
  }

  clearMute(value = 0) {
    this.mute.k = this.mute.s = this.mute.h = this.mute.b = value;
  }

  applySection(S, e, t) {
    this.setLevel(this.base * LEVELS[S.name], t);
    this.clearMute();
    this.lift = S.name === 'solo' ? 2 : 0;
    if (S.name === 'intro') {
      this.mute.s = 1;
      if (S.inB < 4) this.mute.k = 1;
    }
    if (S.name === 'stop' && S.inB < S.clen - 4) this.clearMute(e !== 0 ? 1 : 0);
    if (S.name === 'down') {
      this.mute.s = 1;
      if (e !== 0 && e !== 4) this.mute.k = 1;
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
    if (['blues', 'shuffle', 'slowburn'].includes(this.style)) this.tone(t, m, len * 0.95, 0.034, 'square', 6, 1500);
    else this.lead(t, m, len, 0.07);
  }

  playSolo(tt, bar, e) {
    for (const [, m, l] of this.improv(bar, e)) this.soloPlay(tt, m + this.lift, this.E8 * l);
  }

  playShuffle(t, tt, e, root, q) {
    const { E8 } = this;
    if (e === 0 || e === 4) this.kick(t, 0.85);
    if (e === 7) this.kick(tt, 0.4);
    if (e === 2 || e === 6) this.snare(t, 0.26);
    this.hat(tt, e % 2 ? 0.05 : 0.07);
    if (e % 2 === 0) this.bass(t, root + (q === '7' ? [0, 4, 7, 10] : [0, 3, 5, 7])[e / 2], E8 * 1.6);
    if (e === 0) this.pad(t, chordFor(root, q), E8 * 8);
  }

  playNight(t, tt, e, root, q, third) {
    const { E8 } = this;
    if (e === 0) this.kick(t, 0.8);
    if (e === 5) this.kick(tt, 0.35);
    if (e === 4) this.rim(t, 0.12, 1500);
    if (e % 2) this.hat(tt, 0.035);
    const offset = { 0: 0, 3: 0, 4: 12, 6: 10 }[e];
    if (offset !== undefined) this.bass(e === 3 ? tt : t, root + offset, E8 * (e === 0 ? 2.4 : 1.2));
    if (e === 0) this.drone(t, [root + 12, root + 12 + third, root + 19], E8 * 8, 0.04, 520 + this.tension * 900);
  }

  playSlowburn(t, tt, e, root, q, third) {
    const { E8 } = this;
    if (e === 0 || e === 4) this.kick(t, 0.85);
    if (e === 2 || e === 6) this.snare(t, 0.3);
    this.hat(t, e % 2 ? 0.04 : 0.065);
    const offset = (q === '7' ? BASS_DOMINANT : BASS_MINOR)[e];
    if (offset !== null) this.bass(t, root + offset, E8 * (e === 0 ? 2.6 : 1.6));
    const arpeggio = [0, 7, 12, third + 12, 7, 12, third + 12, 19];
    this.pluck(t, root + 24 + arpeggio[e], E8 * 1.6, 0.03, 'triangle');
    if (e === 0) this.pad(t, [root + 12, root + 12 + third, root + 19], E8 * 8);
  }

  playPulse(t, tt, e, root, q) {
    const { E8 } = this;
    if (e === 0 || e === 4) this.kick(t, 0.85);
    if (e === 2 || e === 6) {
      this.snare(t, 0.22);
      this.clap(t, 0.1);
    }
    this.hat(t, e % 2 ? 0.035 : 0.06);
    this.bass(t, root + (e === 7 ? 12 : 0), E8 * 0.75);
    if (e === 0) this.pad(t, chordFor(root, q), E8 * 8);
  }

  playTheme(S, bar, e, t, tt) {
    if (S.name === 'intro' || (S.name === 'down' && bar % 8 >= 4) || bar % 4 >= 2) return;
    const segment = this.motif[Math.floor(bar / 4) % 4];
    const local = (bar % 4) * 8 + e;
    for (const [pos, k, l] of segment) {
      if (pos !== local) continue;
      const m = 64 + this.key + this.lift + 12 * Math.floor(k / 5) + BLUES_SCALE[k % 5];
      const len = this.E8 * l;
      if (S.name === 'theme2') this.pluck(t, m - 12, len, 0.025, 'triangle');
      if (this.style === 'night') this.tone(tt, m - 12, len * 1.1, 0.07, 'triangle', 14, 2200, 120);
      else if (this.style === 'pulse') this.tone(t, m, len * 0.95, 0.03, 'square', 6, 1500);
      else this.lead(tt, m, len, 0.07);
    }
  }

  playMainStyle(i, t, e, S) {
    const bar = Math.floor(i / 8);
    const slow = this.style === 'slowburn';
    const [root0, q] = slow
      ? [40 + this.key + SLOWBURN_PROG[bar % 8][0], SLOWBURN_PROG[bar % 8][1]]
      : this.prog[bar % 12];
    const root = root0 + this.lift;
    const third = q === 'm' ? 3 : 4;
    const swings = (this.style === 'shuffle' || this.style === 'night') && e % 2;
    const tt = t + (swings ? this.E8 * 0.3 : 0);
    this[STYLE_HANDLERS[this.style]](t, tt, e, root, q, third);
    if (S.name === 'stop' || S.name === 'solo') {
      this.playSolo(tt, bar, e);
      return;
    }
    this.playTheme(S, bar, e, t, tt);
  }

  playBlues(i, t, S) {
    const { E8 } = this;
    const B = Math.floor(i / 8);
    const e = i % 8;
    const bar = B % 12;
    const [root0, q] = this.prog[bar];
    const root = root0 + this.lift;
    const tt = t + (e % 2 ? E8 * 0.18 : 0);
    if (e === 0 || e === 4) this.kick(t);
    if (e === 2 || e === 6) this.snare(t);
    this.hat(tt, (e % 2 ? 0.045 : 0.075) * (1 + this.tension * 1.2));
    const offset = (q === '7' ? BASS_DOMINANT : BASS_MINOR)[e];
    if (offset !== null) this.bass(tt, root + offset, E8 * (e === 0 ? 2.6 : 1.6));
    if (e === 0) this.pad(t, chordFor(root, q), E8 * 8);
    if (S.name === 'stop' || S.name === 'solo') {
      this.playSolo(tt, B, e);
      return;
    }
    if (S.name === 'intro' || (S.name === 'down' && B % 8 >= 4)) return;
    if (e === 0 && bar % 4 === 0) this.phrase = this.makePhrase(Math.floor(this.random() * 4), n => n * 2, 0.3, 2);
    if (bar % 4 >= 2) return;
    const local = (bar % 4) * 8 + e;
    for (const [pos, m, l] of this.phrase) {
      if (pos !== local) continue;
      this.lead(tt, m + this.lift, E8 * l);
      if (S.name === 'theme2') this.pluck(tt, m + this.lift - 12, E8 * l, 0.025, 'triangle');
    }
  }

  playTense(i, t, e, bar, root) {
    const { E8 } = this;
    if (e === 0 || e === 3 || e === 4) this.kick(t);
    if (e === 4) this.snare(t, 0.22);
    this.hat(t, 0.07 + this.tension * 0.05);
    this.hat(t + E8 / 2, 0.035);
    this.bass(t, root + (e === 4 ? 12 : 0), E8 * 0.8);
    if (e === 0) this.drone(t, [root + 12, root + 15, root + 18], E8 * 8, 0.032, 520);
    if (e % 2 === 0) this.pluck(t, root + 24 + (e % 4 ? 1 : 0), E8 * 0.9, 0.045, 'square');
  }

  playDanger(i, t, e, bar, root) {
    const { E8 } = this;
    this.kick(t);
    if (e === 0 || e === 4) this.kick(t + E8 * 0.33);
    if (e === 2 || e === 6) this.snare(t, 0.34);
    this.hat(t, 0.09);
    this.hat(t + E8 / 2, 0.06);
    this.bass(t, root + (e % 2 ? 0 : 12), E8 * 0.7);
    if (e === 0) this.drone(t, [root + 12, root + 18], E8 * 8, 0.04, 700);
    if (e === 0 && bar % 2 === 0) this.siren(t, root + 31, root + 36, E8 * 4, 0.035);
  }

  playFun(i, t, e) {
    const { E8 } = this;
    const [root, quality] = FUN_PROG[Math.floor(i / 8) % 8];
    const chord = CHORDS[quality];
    if (e === 0 || e === 4) this.kick(t);
    if (e === 2 || e === 6) this.clap(t);
    if (e % 2) this.hat(t, 0.06);
    const offset = [0, null, null, 7, 12, null, 7, null][e];
    if (offset !== null) this.bass(t, root + offset, E8 * 0.9);
    this.pluck(t, root + 24 + chord[e % chord.length] + (e >= 4 ? 12 : 0), E8 * 0.8, 0.05);
    if (e === 0) this.pad(t, chord.map(x => root + 12 + x), E8 * 8);
  }

  playLounge(i, t, e) {
    const { E8 } = this;
    const [root, quality] = LOUNGE_PROG[Math.floor(i / 16) % 4];
    const chord = CHORDS[quality];
    const swing = e % 2 ? E8 * 0.33 : 0;
    const beat = i % 16;
    if (e === 0) this.kick(t);
    if (e === 4) this.rim(t, 0.12, 1400);
    this.hat(t + swing, e % 2 ? 0.025 : 0.04);
    if (e % 2 === 0) this.bass(t, root + [0, chord[1], chord[2], chord[3] || 12][e / 2], E8 * 1.7);
    if (beat === 0 || beat === 3 || beat === 10) this.epiano(t + swing, chord.map(x => root + 24 + x), E8 * 2.4);
  }

  playBroadcast(i, t, e) {
    const { E8 } = this;
    if (e === 0) {
      this.kick(t);
      this.drone(t, [28, 35, 40], E8 * 8, 0.075, 360);
    }
    if (e % 2 === 0) this.rim(t, 0.2, e % 4 ? 1200 : 1700);
    if (e === 6 || e === 7) this.snare(t, 0.12);
  }

  playUpdate(i, t, e, bar) {
    const { E8 } = this;
    if (e % 2 === 0) this.kick(t);
    if (e % 2) this.hat(t, 0.08);
    if (e === 2 || e === 6) this.clap(t, 0.2);
    this.bass(t, 40 + (e % 2 ? 12 : 0), E8 * 0.6);
    this.pluck(t, 64 + [0, 3, 7, 10, 12, 10, 7, 3][e] + (bar % 2) * 2, E8 * 0.7, 0.05, 'sawtooth');
  }

  playAlert(i, t, e, bar, root) {
    const { E8 } = this;
    this.kick(t);
    if (e % 2) this.kick(t + E8 * 0.5);
    if (e === 2 || e === 6) this.snare(t, 0.36);
    this.hat(t, 0.1);
    this.hat(t + E8 / 2, 0.07);
    this.bass(t, root + (e % 2 ? 12 : 0), E8 * 0.5);
    if (e === 0) {
      this.siren(t, root + 36, root + 43, E8 * 8, 0.05);
      this.drone(t, [root + 12, root + 13], E8 * 8, 0.035, 900);
    }
    if (e % 4 === 0) this.pluck(t, root + 43 + (e === 4 ? 0 : 5), E8 * 1.6, 0.05, 'square');
  }

  playBattle(i, t, e, bar) {
    const { E8 } = this;
    const fin = this.mode === 'finale';
    const b4 = bar % 4;
    const progression = BATTLE_PROG[this.mode];
    const ch = BATTLE_ROOT + progression[b4];
    const majorThird = progression[b4] === 3 || progression[b4] === 8 || progression[b4] === 10;
    const third = fin && b4 === 3 ? 4 : majorThird ? 4 : 3;

    this.kick(t);
    if (fin && (e === 3 || e === 7)) this.kick(t + E8 * 0.5);
    if (e === 2 || e === 6) {
      this.snare(t, fin ? 0.4 : 0.3);
      this.clap(t, 0.2);
    }
    if (b4 === 3 && e >= 6) {
      this.snare(t + E8 * 0.5, 0.22);
      if (fin) this.snare(t + E8 * 0.25, 0.16);
    }
    this.hat(t, 0.045);
    this.hat(t + E8 / 2, fin ? 0.11 : 0.09);

    this.bass(t, ch - 12 + (e % 2 ? 12 : 0), E8 * 0.45);
    if (fin) this.bass(t + E8 * 0.5, ch - 12 + (e % 2 ? 0 : 12), E8 * 0.3);

    if (e === 0) this.pad(t, [ch + 12, ch + 12 + third, ch + 19], E8 * 8);
    if (e === 0 || e === 3 || e === 6) {
      for (const x of [0, third, 7]) this.pluck(t, ch + 24 + x, E8 * 0.5, fin ? 0.03 : 0.025, 'sawtooth');
    }

    const row = BATTLE_MELODY[this.mode][b4];
    const m = row[e];
    if (m !== null) {
      let k = e + 1;
      while (k < 8 && row[k] === null) k++;
      const len = E8 * (k - e) * 0.92;
      const base = BATTLE_ROOT + 24;
      this.lead(t, base + m, len, fin ? 0.06 : 0.055);
      if (fin) this.pluck(t, base + m - 12, len, 0.035, 'square');
    }
    if (fin && e === 0 && bar % 8 === 0) this.bell(t, BATTLE_ROOT + 36, 0.08, 1.6);
    if (!fin && e === 0 && bar % 8 === 4) this.bell(t, BATTLE_ROOT + 36 + 7, 0.05, 1.2);
  }

  playFight(i, t, e, bar, root) {
    const { E8 } = this;
    this.kick(t);
    if (e === 2 || e === 6) this.snare(t, 0.38);
    if (e === 7) this.snare(t, 0.15);
    this.hat(t, 0.08);
    this.hat(t + E8 / 2, 0.05);
    this.bass(t, root + (e === 3 || e === 7 ? 12 : 0), E8 * 0.6);
    if (e === 0 || e === 3 || e === 6) {
      this.pluck(t, root + 24 + (e === 3 ? 3 : e === 6 ? 5 : 0), E8 * 0.6, 0.06, 'sawtooth');
    }
  }

  playAlt(i, t, e) {
    const bar = Math.floor(i / 8) % 12;
    const [root] = this.prog[bar];
    const handler = ALT_HANDLERS[this.mode];
    if (handler) this[handler](i, t, e, bar, root);
  }

  setTension(v) {
    this.tension = clamp(v, 0, 1);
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

  se(name, t) {
    const note = /^n([0-3])$/.exec(name);
    if (note) {
      this.bell(t, [72, 76, 79, 84][+note[1]], 0.11, 0.7);
      return;
    }
    const effect = this.effects[name];
    if (effect) effect(t);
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
      this.clearMute();
      this.lift = 0;
      this.setLevel(0.5, t);
      this.playAlt(i, t, i % 8);
      return;
    }

    const e = i % 8;
    const S = sectionAt(Math.floor(i / 8), length);
    this.applySection(S, e, t);

    if (S.last && e >= 5 && S.name !== 'stop') {
      const previous = this.mute.s;
      this.mute.s = 0;
      this.snare(t + this.E8 * 0.5, 0.1 + (e - 5) * 0.05);
      this.mute.s = previous;
    }

    if (this.style === 'blues') this.playBlues(i, t, S);
    else this.playMainStyle(i, t, e, S);
  }

  sting(t) {
    this.clearMute();
    [76, 74, 71, 70, 67, 64, 52, 40].forEach((m, i) => this.lead(t + i * 0.15, m, 0.55, 0.09));
    this.kick(t);
    this.snare(t + 0.02, 0.5);
  }
}