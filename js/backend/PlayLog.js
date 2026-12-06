export default class PlayLog {
  static KEY = 'playlog';
  static MAX_ENTRIES = 300;
  static SAVE_DELAY = 400;
  static noLog = false;

  constructor(store) {
    this.store = store;
    this.entries = this.load();
    this.saveTimer = 0;
  }

  load() {
    try {
      const data = JSON.parse(this.store.get(PlayLog.KEY) || '[]');
      return Array.isArray(data) ? data : [];
    } catch { return []; }
  }

  trim() {
    const excess = this.entries.length - PlayLog.MAX_ENTRIES;
    if (excess > 0) this.entries.splice(0, excess);
  }

  persist() {
    try {
      store.set(PlayLog.KEY, JSON.stringify(this.entries));
    } catch { }
  }

  scheduleSave() {
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => this.persist(), PlayLog.SAVE_DELAY);
  }

  remove() {
    this.entries = [];
    try {
      this.store.remove(PLAYLOG_KEY);
    } catch { }
  }

  add(type, details) {
    if (PlayLog.noLog) return;
    this.entries.push({
      at: Date.now(),
      t: Math.round(playT || 0),
      type,
      ...details
    });
    this.trim();
    this.scheduleSave();
  }
}