import { clamp } from '../utils/MathUtils.js';
import Music from './Music.js';
import Sound from './Sound.js';

export { reqBGM } from './Music.js';

export default class Band {
  constructor(ctx, dest, style, key, seed) {
    this.sound = new Sound(ctx, dest);
    this.music = new Music(this.sound, style, key, seed);
  }

  setTension(v) {
    this.sound.tension = clamp(v, 0, 1);
  }

  setMode(m) {
    this.music.setMode(m);
  }

  getMode() {
    return this.music.getMode();
  }

  step() {
    return this.music.step();
  }

  section() {
    return this.music.section();
  }

  schedule(i, t) {
    this.music.schedule(i, t);
  }

  se(name, t) {
    this.sound.se(name, t);
  }

  sting(t) {
    this.sound.sting(t);
  }
}