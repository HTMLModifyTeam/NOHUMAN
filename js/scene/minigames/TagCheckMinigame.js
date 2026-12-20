import { me } from '../../../main.js';
import { pick } from '../../utils/Random.js';
import ChoiceMinigame from './ChoiceMinigame.js';

const SUFFIXES = ['MINI', 'PRO', 'TURBO', 'MAX', 'ULTRA'];

function tagVariants(name) {
  if (name == null) return [];

  const out = new Set();
  const parts = name.split(' ');
  const numIndex = parts.findIndex(part => /^\d/.test(part));
  if (numIndex >= 0) {
    const original = parts[numIndex];
    const decimals = original.includes('.') ? 1 : 0;
    for (const delta of decimals ? [0.1, -0.1] : [1, -1]) {
      const shifted = parts.slice();
      shifted[numIndex] = (parseFloat(original) + delta).toFixed(decimals);
      out.add(shifted.join(' '));
    }
  }
  if (SUFFIXES.includes(parts.at(-1))) out.add(parts.slice(0, -1).join(' '));
  else out.add(`${name} ${pick(SUFFIXES)}`);
  out.add(parts.length > 1 ? parts.slice().reverse().join(' ') : `${name} 2`);
  out.delete(name);
  return [...out].slice(0, 2);
}

export default class TagCheckMinigame extends ChoiceMinigame {
  static kind = 'tagcheck';

  lateSuspicion = 20;

  build() {
    return {
      choices: [{ t: me.name, ok: true }, ...tagVariants(me.name).map(t => ({ t }))],
      question: this.text.a,
      limit: 9
    };
  }
}