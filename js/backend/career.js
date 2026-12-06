import { store } from '../../main.js';
import { $, resEl } from '../utils/utils.js';

const CAREER_KEY = 'career';

const TEXT = Object.freeze({
  head: 'AI career',
  up: 'Promoted!',
  next: (title, left) => `${left} more to "${title}"`,
  gate: title => `Your title: ${title}`
});

const RANKS = Object.freeze([
  { p: 0, n: 'Rookie AI' },
  { p: 10, n: 'Trainee AI' },
  { p: 30, n: 'Full-fledged AI' },
  { p: 60, n: 'Veteran AI' },
  { p: 120, n: 'Senior AI' },
  { p: 250, n: 'Legendary AI' }
]);

const DEFAULT_DATA = Object.freeze({
  v: 1,
  sec: 0,
  quests: 0,
  found: 0,
  clears: 0,
  runs: 0
});

const EMPTY_ADDED = Object.freeze({
  sec: 0,
  quests: 0,
  found: 0,
  clears: 0,
  runs: 0
});

export default class Career {
  static TEXT = TEXT;
  static RANKS = RANKS;

  runAdded = { ...EMPTY_ADDED };
  questsThisRun = 0;
  rankStart = 0;

  constructor(manual, playT, found, playLog) {
    this.MANUAL = manual;
    this.playT = playT;
    this.found = found;
    this.playLog = playLog;
  }

  load() {
    try {
      const data = JSON.parse(store.get(CAREER_KEY));
      return data ? { ...DEFAULT_DATA, ...data } : { ...DEFAULT_DATA };
    } catch { return { ...DEFAULT_DATA }; }
  }

  save(data) {
    try {
      store.set(CAREER_KEY, JSON.stringify(data));
    } catch { }
    return data;
  }

  score(data = this.load()) {
    return Math.floor(data.sec / 60) + data.quests * 5 + data.found * 5 + data.clears * 20;
  }

  rank(score = this.score()) {
    return Math.max(0, RANKS.findLastIndex(r => score >= r.p));
  }

  init(atfirst, S = {}) {
    this.rankStart = this.rank();
    if (atfirst) {
      this.runAdded = { ...EMPTY_ADDED };
      this.questsThisRun = 0;
      return;
    }

    this.runAdded = S.careerAdded || {
      sec: Math.floor(S.playT || 0),
      quests: 0,
      found: S.found || 0,
      clears: 0,
      runs: 0
    };
    this.questsThisRun = S.questsThisRun || 0;
  }

  add(end = false, clear = false) {
    if (this.MANUAL) return;
    const data = this.load();
    const _found = this.found;
    const current = {
      sec: Math.floor(this.playT),
      quests: this.questsThisRun,
      _found,
      clears: clear ? 1 : 0,
      runs: end ? 1 : 0
    };
    for (const key of Object.keys(current)) {
      const already = this.runAdded[key] || 0;
      data[key] = (data[key] || 0) + Math.max(0, current[key] - already);
      this.runAdded[key] = Math.max(already, current[key]);
    }
    this.save(data);
  }

  panel(card, before) {
    const score = this.score();
    const rank = this.rank(score);
    const curRank = RANKS[rank];
    const promoted = rank > this.rankStart;
    const el = resEl(card, 'careerPanel', before);
    const head = document.createElement('b');
    const name = document.createElement('strong');

    el.textContent = '';
    head.textContent = promoted ? TEXT.up : TEXT.head;
    name.textContent = curRank.n;
    if (promoted) name.className = 'careerUp';
    el.append(head, name);

    if (rank < RANKS.length - 1) {
      const next = RANKS[rank + 1];
      const span = next.p - curRank.p;
      const percent = Math.max(0, Math.min(100, (score - curRank.p) / span * 100));
      const bar = document.createElement('i');
      const fill = document.createElement('i');
      const label = document.createElement('span');

      bar.className = 'careerBar';
      fill.style.width = `${percent}%`;
      bar.append(fill);
      label.textContent = TEXT.next(next.n, next.p - score);
      el.append(bar, label);
    }

    if (promoted) this.playLog.add('rank', { r: rank });
    return el;
  }

  gate() {
    const el = $('careerGate');
    if (!el) return;
    const data = this.load();
    el.textContent = data.runs ? TEXT.gate(RANKS[this.rank(this.score(data))].n) : '';
  }
}