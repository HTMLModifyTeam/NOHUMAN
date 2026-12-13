export default class Story {
  constructor(parameters) {
    this.trapN = 0;
    this.trapDeck = {};
  }

  static get trapStage() {
    return this.trapN < 2 ? 1 : this.trapN < 6 ? 2 : 3;
  }
}