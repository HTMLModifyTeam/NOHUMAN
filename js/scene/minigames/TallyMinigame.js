import { npcs } from '../../../main.js';
import { mix, pick } from '../../utils/Random.js';
import ChoiceMinigame from './ChoiceMinigame.js';

export default class TallyMinigame extends ChoiceMinigame {
  static kind = 'tally';

  fam = '';

  get body() {
    return this.q;
  }

  build() {
    const counts = {};
    for (const d of npcs) {
      if (d.gone || areaOf(d) !== 'park') continue;
      counts[d.fam] = (counts[d.fam] || 0) + 1;
    }

    const families = Object.keys(counts);
    const pool = [3, 2, 1].map(min => families.filter(k => counts[k] >= min)).find(list => list.length) || [];
    const family = pool.length ? pick(pool) : 'GPT';
    const total = counts[family] || 0;
    const rank = Math.min(Math.floor(Math.random() * 4), total);
    const lower = mix([1, 2, 3].map(k => total - k).filter(v => v >= 0)).slice(0, rank);
    const upper = mix([1, 2, 3, 4].map(k => total + k)).slice(0, 3 - rank);
    this.fam = family;
    return {
      choices: [{ t: String(total), ok: true }, ...[...lower, ...upper].map(v => ({ t: String(v) }))],
      question: this.text.a(family),
      limit: 10
    };
  }
}