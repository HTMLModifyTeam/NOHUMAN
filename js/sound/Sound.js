const MIN_LEVEL = 0.0001;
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

const mtof = m => 440 * 2 ** ((m - 69) / 12);

export default class Sound {
  constructor(ctx, dest) {
    this.ctx = ctx;
    this.tension = 0;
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
    this.effects = this.createEffects();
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

  se(name, t) {
    const note = /^n([0-3])$/.exec(name);
    if (note) {
      this.bell(t, [72, 76, 79, 84][+note[1]], 0.11, 0.7);
      return;
    }
    const effect = this.effects[name];
    if (effect) effect(t);
  }

  sting(t) {
    this.clearMute();
    [76, 74, 71, 70, 67, 64, 52, 40].forEach((m, i) => this.lead(t + i * 0.15, m, 0.55, 0.09));
    this.kick(t);
    this.snare(t + 0.02, 0.5);
  }
}