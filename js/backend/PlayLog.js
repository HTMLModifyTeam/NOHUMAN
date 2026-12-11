import { store } from '../../main.js';
import { GAME } from '../data/GAME.js';

const PLAYLOG_KEY = 'play_log';
const NOLOG_KEY = 'no_log';

export default class PlayLog {
  static MAX_ENTRIES = 300;
  static SAVE_DELAY = 400;
  static noLog = false;

  constructor() {
    this.entries = this.load();
    this.saveTimer = 0;
    PlayLog.noLog = store.get(NOLOG_KEY) === '1';
  }

  load() {
    try {
      const data = JSON.parse(store.get(PLAYLOG_KEY) || '[]');
      return Array.isArray(data) ? data : [];
    } catch { return []; }
  }

  trim() {
    const excess = this.entries.length - PlayLog.MAX_ENTRIES;
    if (excess > 0) this.entries.splice(0, excess);
  }

  persist() {
    try {
      store.set(PLAYLOG_KEY, JSON.stringify(this.entries));
    } catch { }
  }

  scheduleSave() {
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => this.persist(), PlayLog.SAVE_DELAY);
  }

  remove() {
    this.entries = [];
    try {
      store.remove(PLAYLOG_KEY);
    } catch { }
  }

  add(type, details) {
    if (PlayLog.noLog) return;
    this.entries.push({
      at: Date.now(),
      t: Math.round(GAME.playT || 0),
      type,
      ...details
    });
    this.trim();
    this.scheduleSave();
  }

  static toggleNoLog(func = function () { }) {
    PlayLog.noLog = !PlayLog.noLog;
    try { store.set('no_log', PlayLog.noLog ? '1' : '0'); } catch { }
    func();
  }
}