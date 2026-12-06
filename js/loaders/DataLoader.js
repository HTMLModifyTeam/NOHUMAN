const DEFAULT_BASE_URL = 'https://raw.githubusercontent.com/HTMLModifyTeam/DATA/refs/heads/main/NOHUMAN';

// Folders that exist on the remote store. Target keys not listed here
// (e.g. HUNT.quote) are local-only and are never requested.
const DEFAULT_FOLDERS = ['SOLO', 'MATE', 'RIVAL', 'DEF', 'THINK', 'OPEN', 'SMALL'];

/**
 * Loads remote JSON data into registered target objects.
 *
 * Layout of the remote store:
 *   NOHUMAN/SOLO/1.json, 2.json, ...
 *   NOHUMAN/MATE/..., RIVAL/..., DEF/..., THINK/..., OPEN/..., SMALL/...
 *
 * Each target is an object whose keys are arrays, e.g.
 *   LINES = { solo: [], mate: [], rival: [] }
 *   HUNT  = { def: [], think: [], open: [], small: [] }
 * Key "solo" maps to the remote folder "SOLO", and so on.
 * Each JSON file is expected to be an array; its items are appended
 * to the matching array on the target.
 */
export default class DataLoader {
  /**
   * @param {Object<string, Object<string, Array>>} targets  e.g. { lines: LINES, hunt: HUNT }
   * @param {Object} [options]
   * @param {string} [options.baseUrl]   Remote store URL.
   * @param {number} [options.batchSize] Files requested in parallel per folder.
   * @param {number} [options.maxFiles]  Safety cap on files per folder.
   * @param {string[]} [options.folders] Remote folder names that exist.
   * @param {Function} [options.fetch]   Custom fetch implementation.
   */
  constructor(targets = {}, options = {}) {
    this.targets = targets;
    this.baseUrl = (options.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, '');
    this.batchSize = options.batchSize ?? 5;
    this.maxFiles = options.maxFiles ?? 200;
    this.folders = new Set((options.folders ?? DEFAULT_FOLDERS).map((f) => f.toUpperCase()));
    this._fetch = options.fetch ?? ((...args) => fetch(...args));
    this._loaded = new Set();   // "name" or "name.key" already loaded
    this._pending = new Map();  // in-flight promises, to avoid duplicate requests
  }

  /** Register (or replace) a target after construction. */
  register(name, target) {
    this.targets[name] = target;
    return this;
  }

  /** True if target[key] exists, is an array, and has a remote folder. */
  hasKey(name, key) {
    const target = this.targets[name];
    return (
      !!target &&
      Object.prototype.hasOwnProperty.call(target, key) &&
      Array.isArray(target[key]) &&
      this.folders.has(key.toUpperCase())
    );
  }

  /**
   * Load every folder of a target (e.g. 'lines' -> SOLO, MATE, RIVAL).
   * Calling it again for an already loaded target does nothing.
   * @returns {Promise<Object>} the target object
   */
  async load(name) {
    const target = this.targets[name];
    if (!target) throw new Error(`DataLoader: unknown target "${name}"`);

    if (this._loaded.has(name)) return target;
    if (this._pending.has(name)) return this._pending.get(name);

    const promise = (async () => {
      // Only keys that exist on the target AND have a remote folder.
      // Local-only keys such as HUNT.quote are skipped.
      const keys = Object.keys(target).filter((k) => this.hasKey(name, k));
      await Promise.all(keys.map((key) => this.loadKey(name, key)));
      this._loaded.add(name);
      return target;
    })().finally(() => this._pending.delete(name));

    this._pending.set(name, promise);
    return promise;
  }

  /** Load all registered targets. */
  async loadAll() {
    await Promise.all(Object.keys(this.targets).map((n) => this.load(n)));
    return this.targets;
  }

  /**
   * Load a single folder of a target (e.g. loadKey('lines', 'solo')).
   * Returns [] if the key is missing on the target or has no remote folder.
   * @returns {Promise<Array>} the items that were added
   */
  async loadKey(name, key) {
    if (!this.targets[name]) throw new Error(`DataLoader: unknown target "${name}"`);
    if (!this.hasKey(name, key)) return [];
    const target = this.targets[name];

    const id = `${name}.${key}`;
    if (this._loaded.has(id)) return [];

    const items = await this._fetchFolder(key.toUpperCase());
    target[key].push(...items);
    this._loaded.add(id);
    return items;
  }

  /** Fetch N.json files (1, 2, 3, ...) until one is missing. */
  async _fetchFolder(folder) {
    const items = [];
    let next = 1;
    let done = false;

    while (!done && next <= this.maxFiles) {
      const batch = [];
      for (let i = 0; i < this.batchSize && next + i <= this.maxFiles; i++) {
        batch.push(this._fetchJson(`${this.baseUrl}/${folder}/${next + i}.json`));
      }
      const results = await Promise.all(batch);

      for (const data of results) {
        if (data === null) { done = true; break; } // first gap ends the folder
        Array.isArray(data) ? items.push(...data) : items.push(data);
      }
      next += this.batchSize;
    }
    return items;
  }

  /** GET a JSON file. Returns null on 404; throws on other failures. */
  async _fetchJson(url) {
    const res = await this._fetch(url, { method: 'GET' });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`DataLoader: ${res.status} ${res.statusText} for ${url}`);
    return res.json();
  }
}