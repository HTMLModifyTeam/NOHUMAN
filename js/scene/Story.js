export default class Story {
  constructor(parameters) {
    this.trapN = 0;
    this.trapDeck = {};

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
    this.order = questDeck(true);
    this.nextT = 40;
    this.recruitT = 90;
    this.sbMade = 0;
  }

  static get trapStage() {
    return this.trapN < 2 ? 1 : this.trapN < 6 ? 2 : 3;
  }
}