const params = new URLSearchParams(location.search);
let seed = params.has('manual') ? 20261116 : (crypto.getRandomValues(new Uint32Array(1))[0] | 0);

/**
 * Generates a deterministic pseudo-random number between 0 (inclusive) and 1 (exclusive).
 *
 * @return {number} A pseudo-random floating-point number.
 */
export function rnd() {
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/**
 * Randomly shuffles an array in place using the Fisher-Yates algorithm.
 *
 * @template T
 * @param {T[]} arr - The array to shuffle.
 * @param {() => number} [rng=Math.random] - The random number generator.
 * @return {T[]} The shuffled array.
 */
export function shuffle(arr, rng = Math.random) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Returns a randomly reordered copy of an array.
 *
 * @template T
 * @param {T[]} a - The source array.
 * @param {() => number} [rng=Math.random] - The random number generator.
 * @return {T[]} A randomly reordered copy of the array.
 */
export const mix = (a, rng = Math.random) => a.slice().map(_v => [rng(), _v]).sort((_a, _b) => _a[0] - _b[0]).map(_p => _p[1]);

/**
 * Generates a random number within a specified range.
 *
 * @param {number} a - The minimum value (inclusive).
 * @param {number} b - The maximum value (exclusive).
 * @return {number} A random floating-point number between a and b.
 */
export const R = (a, b) => a + (b - a) * rnd();

/**
 * Returns a randomly selected element from an array.
 *
 * @template T
 * @param {T[]} a - The source array.
 * @return {T|undefined} A randomly selected element, or undefined if the array is empty.
 */
export const pick = a => a[Math.floor(rnd() * a.length)];

// To avoid repeating the same sentences, output each item from every category exactly once before reshuffling.
const bagsByList = new WeakMap();
const bagsByKey = new Map();

/**
 * Returns the next randomly ordered item from a list without repeating items
 * until every item has been selected.
 *
 * Each list maintains its own shuffled selection order. Once all items have
 * been selected, the order is reshuffled. The same item is not selected twice
 * consecutively across reshuffles when the list contains multiple items.
 *
 * @template T
 * @param {T[]} list - The source list.
 * @param {object|string|number} [key] - An optional identifier for sharing a selection sequence.
 * @return {T|undefined} The next selected item, or undefined if the list is empty.
 */
export function pickItem(list, key) {
  const n = list.length;
  if (n === 0) return undefined;

  const id = key ?? list;
  const store = typeof id === 'object' || typeof id === 'function' ? bagsByList : bagsByKey;
  let bag = store.get(id);

  // Refill when empty, or when the list size changed
  if (!bag || bag.pos >= bag.order.length || bag.size !== n) {
    const order = shuffle(Array.from({ length: n }, (_, i) => i));
    const last = bag ? bag.last : -1;
    if (n > 1 && order[0] === last) {
      const j = 1 + Math.floor(rnd() * (n - 1));
      [order[0], order[j]] = [order[j], order[0]];
    }
    bag = { order, pos: 0, size: n, last };
    try { store.set(id, bag); } catch { }
  }

  const i = bag.order[bag.pos++];
  bag.last = i;
  return list[i];
}
