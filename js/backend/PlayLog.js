import { store } from '../../main.js';
import { GAME } from '../data/GAME.js';
import { mmss } from '../utils/StringUtils.js';

const PLAYLOG_KEY = 'play_log';
const NOLOG_KEY = 'no_log';

const signed = n => `${n > 0 ? '+' : ''}${n}`;

const FORMATTERS = {
  start: e => `\n===== ${new Date(e.at).toLocaleString()} ${e.name} =====`,

  ask: (e, time) => {
    const flags = `${e.bait ? '・Luring' : ''}${e.probe ? '・Probing' : ''}`;
    const source = `${e.src}${e.rule ? `・${e.rule}` : ''}`;

    return [
      `${time} Question (${e.by}${flags}): ${e.q}`,
      `   Answer: ${e.a}`,
      `   Judgment: ${e.cat} (${source}) → Response: ${e.reply}`,
    ].join('\n');
  },

  talk: (e, time) => [
    `${time} Conversation (${e.to}): ${e.q}`,
    `   Response: ${e.reply}`,
    e.extras?.length && `   Info: ${e.extras.join(' / ')}`,
    `   Human-likeness of approach: ${e.ps}・Reception: ${e.rp ?? '-'} (Trust ${signed(e.dTr ?? 0)}) (${e.src})`,
  ].filter(Boolean).join('\n'),

  report: (e, time) => `${time} Report (${e.to}): ${e.reason}\n   Result: ${e.result} → ${e.line || ''}`,
  sus: (e, time) => `${time} Suspicion ${signed(e.v)} → ${e.now}${e.why ? ` (${e.why})` : ''}`,
  bc: (e, time) => `${time} Broadcast "${e.kind}": ${e.ok ? 'Success' : 'Failure'} ${e.msg}`,
  ix: (e, time) => `${time} ${e.kind}:${e.choice || ''} → ${e.text}`,
  gag: (e, time) => `${time} Gag: ${e.kind}`,
  out: (e, time) => `${time} Expelled: ${e.why}`,
};

const formatUnknown = (e, time) => `${time} ${e.type} ${JSON.stringify(e)}`;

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

  format() {
    return this.entries.map(e => {
      const formatter = Object.hasOwn(FORMATTERS, e.type) ? FORMATTERS[e.type] : formatUnknown;
      return formatter(e, `[${mmss(e.t)}]`);
    }).join('\n');
  }

  static toggleNoLog(func = function () { }) {
    PlayLog.noLog = !PlayLog.noLog;
    try { store.set('no_log', PlayLog.noLog ? '1' : '0'); } catch { }
    func();
  }
}