import { Music, npcs } from '../../../main.js';
import { CONFIG } from '../../data/GAME.js';
import { rnd } from '../../utils/Random.js';
import Minigame from './Minigame.js';

const BEATS = [3.2, 4.8, 6.4];
const CUE_WINDOW = 0.3;
const MARK_DELAY = 0.45;
const END_DELAY = 0.8;

export default class UpdateMinigame extends Minigame {
  static kind = 'update';

  constructor(host) {
    super(host);
    this.beats = [];
    this.hit = [];
    this.fired = 0;
  }

  start() {
    this.beats = [...BEATS];
    this.hit = this.beats.map(() => false);
    this.fired = 0;
  }

  update(dt) {
    const B = this.text;
    const { root, jumpButton } = this.host;

    for (const beat of this.beats) {
      if (this.t - dt < beat && this.t >= beat) Music.se('beat');
    }

    const isCue = this.beats.some(beat => Math.abs(beat - this.t) < CUE_WINDOW);
    const marks = this.hit
      .map((hit, i) => (this.t > this.beats[i] + MARK_DELAY ? (hit ? '●' : 'x') : '○'))
      .join(' ');
    this.show(B.t, isCue ? B.now : B.a, marks, isCue);
    root.querySelector('.k').textContent = CONFIG.IS_TOUCH ? 'the JUMP button (bottom right)' : 'SPACE to jump';
    jumpButton.classList.toggle('go', CONFIG.IS_TOUCH && isCue);

    while (this.fired < this.beats.length && this.t >= this.beats[this.fired]) {
      for (const d of npcs) {
        if (d.gone || d.state === 'event' || d.state === 'leaving') continue;
        if (d.human && rnd() < 0.4) this.markFail(d);
        else d.bcv = 5.2;
      }
      this.fired++;
    }

    if (this.t <= this.beats.at(-1) + END_DELAY) return;
    const misses = this.hit.filter(h => !h).length;
    if (!misses) {
      this.end(true, B.ok, -6);
      return;
    }
    this.end(false, `${B.why} (${misses}/${this.beats.length})`, 8 * misses, B.why);
  }
}