export default class Arc {
  constructor() {
    this.smearT = 40;
    this.goodT = 45;
    this.plotT = 25;
    this.plot = null;
    this.battle = null;
    this.up = null;
    this.deeds = [];
    this.lvSaid = 1;
    this.deeds ||= [];
  }

  addDeed(kind, time) {
    this.deeds.push({ k: kind, t: time });
    if (this.deeds.length > 6) this.deeds.shift();
    this.goodT = Math.min(this.goodT, 10);
  }

  queueTipoff(ai, reason, time) {
    if (!ai || ai.gone) return false;
    const queue = this.tipoffs ||= [];
    queue.push({ a: ai, why: reason, t: time });
    if (queue.length > 3) queue.shift();
    return true;
  }

  threatLevel({ revealed, rogueGone, followerCount, elapsed }) {
    if (!revealed || rogueGone) return 0;
    return followerCount >= 7 ? 4 : (followerCount >= 5 || elapsed > 600) ? 3 : (followerCount >= 3 || elapsed > 330) ? 2 : 1;
  }
}