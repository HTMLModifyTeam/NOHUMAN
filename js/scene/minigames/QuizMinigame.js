import { rnd } from '../../utils/Random.js';
import ChoiceMinigame from './ChoiceMinigame.js';

export default class QuizMinigame extends ChoiceMinigame {
  static kind = 'quiz';

  get body() {
    return this.text.a(this.q);
  }

  build() {
    const a = 12 + Math.floor(rnd() * 38);
    const b = 11 + Math.floor(rnd() * 29);
    const multiply = rnd() < 0.4;
    const x = multiply ? 3 + Math.floor(rnd() * 7) : b;
    const answer = multiply ? a * x : a + b;
    const step = multiply ? x : 10;
    return {
      choices: [
        { t: String(answer), ok: true },
        { t: String(answer + step) },
        { t: String(answer - (multiply ? x : 1)) },
        { t: String(answer + 2) }
      ],
      question: multiply ? `${a} x ${x}` : `${a} + ${b}`,
      limit: 6
    };
  }
}