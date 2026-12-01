import Band from './Band.js';

const MUSIC_STORE_KEY = 'music';
const SCHEDULE_AHEAD = 0.18;
const SCHEDULE_INTERVAL_MS = 30;
const START_DELAY = 0.12;
const STING_DELAY = 0.05;
const FANFARE_DELAY = 0.08;
const SE_DELAY = 0.01;

export default class MusicPlayer {
  constructor(store) {
    this.store = store;
    this.ctx = null;
    this.output = null;
    this.band = null;
    this.timer = null;
    this.nextTime = 0;
    this.step = 0;
    this.started = false;
    this.dead = false;
    this.enabled = this.loadPreference();
    this.tick = this.tick.bind(this);
  }

  loadPreference() {
    try {
      return this.store.get(MUSIC_STORE_KEY) !== 'off';
    } catch {
      return true;
    }
  }

  savePreference() {
    try {
      this.store.set(MUSIC_STORE_KEY, this.enabled ? 'on' : 'off');
    } catch { }
  }

  unlockAudioSession() {
    try {
      const session = navigator.audioSession;
      if (session && session.type !== 'playback') session.type = 'playback';
    } catch { }
  }

  ensureContext() {
    if (this.ctx) return true;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return false;
    this.ctx = new AudioContextClass();
    this.output = this.ctx.createGain();
    this.output.connect(this.ctx.destination);
    this.band = new Band(this.ctx, this.output);
    return true;
  }

  tick() {
    if (this.dead) return;
    const horizon = this.ctx.currentTime + SCHEDULE_AHEAD;
    while (this.nextTime < horizon) {
      this.band.schedule(this.step, this.nextTime);
      this.nextTime += this.band.step();
      this.step++;
    }
  }

  halt() {
    this.dead = true;
    clearInterval(this.timer);
  }

  start() {
    if (this.dead || !this.enabled) return;
    this.unlockAudioSession();
    if (!this.ensureContext()) return;
    if (this.ctx.state !== 'running') this.ctx.resume();
    if (this.started) return;
    this.started = true;
    this.nextTime = this.ctx.currentTime + START_DELAY;
    this.step = 0;
    this.timer = setInterval(this.tick, SCHEDULE_INTERVAL_MS);
  }

  toggle() {
    this.enabled = !this.enabled;
    this.savePreference();
    if (this.output) this.output.gain.setTargetAtTime(this.enabled ? 1 : 0, this.ctx.currentTime, 0.05);
    if (this.enabled) this.start();
    return this.enabled;
  }

  isOn() {
    return this.enabled;
  }

  audible() {
    return !!this.ctx && this.ctx.state === 'running';
  }

  tension(v) {
    if (this.band) this.band.setTension(v);
  }

  mode(m) {
    if (this.band) this.band.setMode(m);
  }

  getMode() {
    return this.band ? this.band.getMode() : null;
  }

  section() {
    return this.band ? this.band.section() : null;
  }

  se(name, force) {
    if (!this.enabled || !this.ctx || !this.band || (this.dead && !force)) return;
    try {
      this.band.se(name, this.ctx.currentTime + SE_DELAY);
    } catch { }
  }

  out() {
    if (!this.started || this.dead) return;
    this.halt();
    this.band.sting(this.ctx.currentTime + STING_DELAY);
  }

  win() {
    if (!this.started || this.dead || !this.band) return;
    this.halt();
    if (!this.enabled) return;
    try {
      this.band.se('fanfare', this.ctx.currentTime + FANFARE_DELAY);
    } catch { }
  }
}