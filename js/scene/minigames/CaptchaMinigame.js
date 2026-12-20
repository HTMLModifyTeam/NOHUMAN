import { CAPTCHA } from '../../data/CAPTCHA.js';
import { pickItem } from '../../utils/Random.js';
import ChoiceMinigame from './ChoiceMinigame.js';

export default class CaptchaMinigame extends ChoiceMinigame {
  static kind = 'captcha';

  lateSuspicion = 20;

  get body() {
    return `${this.text.a}\n${this.q}`;
  }

  build() {
    const item = pickItem(CAPTCHA, 'cap');
    return {
      choices: [{ t: item.ai, ok: true }, ...item.hu.map(t => ({ t }))],
      question: item.q,
      limit: 8
    };
  }
}