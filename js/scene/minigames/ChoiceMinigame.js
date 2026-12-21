import { me } from '../../../main.js';
import { mix } from '../../utils/Random.js';
import Minigame from './Minigame.js';

export default class ChoiceMinigame extends Minigame {
  lateSuspicion = 15;

  constructor(host) {
    super(host);
    this.ch = [];
    this.q = '';
  }

  get body() {
    return this.text.a;
  }

  build() {
    return { choices: [], question: '', limit: 0 };
  }

  start() {
    const { choices, question, limit } = this.build();
    this.setChoices(choices, question, limit);
  }

  setChoices(choices, question, limit) {
    this.ch = mix(choices);
    this.q = question;
    this.limit = limit;
    this.renderChoices();
  }

  renderChoices() {
    const box = this.host.root.querySelector('.c');
    box.textContent = '';
    this.ch.forEach((option, i) => {
      const button = document.createElement('button');
      const label = document.createElement('b');
      label.textContent = i + 1;
      button.append(label, option.t);
      button.addEventListener('click', () => this.pick(i));
      box.append(button);
    });
  }

  pick(index) {
    const option = this.ch[index];
    if (this.ph || !option) return;
    const B = this.text;
    this.ph = 1;
    if (option.ok) {
      this.end(true, B.ok, -5);
      return;
    }
    note(me, 'talk', { quote: option.t, question: this.q });
    this.end(false, B.why, 25, B.why);
  }

  timedOut() {
    if (this.limit - this.t > 0 || this.ph) return;
    const B = this.text;
    this.ph = 1;
    this.end(false, B.late, this.lateSuspicion, B.why);
  }

  /** @override */
  shouldTick() {
    return true;
  }

  /** @override */
  update() {
    this.show(this.text.t, this.body, Math.max(0, Math.ceil(this.limit - this.t)));
    this.timedOut();
  }
}