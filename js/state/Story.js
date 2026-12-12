import { pick } from '../utils/Random.js';

export default class Story {
  constructor(ROGUE_SPOTS) {
    this.baitI = Math.floor(Math.random() * 3);
    this.revealed = false;
    this.revealT = 0;
    this.ci = 0;
    this.shareCd = 0;
    this.whisperT = 30;
    this.level = 1;
    this.baitT = 20;
    this.stage = 0;
    this.quest = null;
    this.order = [];
    this.nextT = 40;
    this.recruitT = 90;
    this.sbMade = 0;

    this.rogue = null;
    this.spots = ROGUE_SPOTS;
  }

  init(npcs) {
    const cands = npcs.filter(d => !d.human);
    this.rogue = pick(cands);
    this.rogue.rogue = true;
    this.rogue.spot = pick(Object.keys(this.spots));
  }
}