const params = new URLSearchParams(location.search);
let seed = params.has('manual') ? 20261116 : (crypto.getRandomValues(new Uint32Array(1))[0] | 0);

export function rnd() {
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
export const mix = a => a.slice().map(_v => [Math.random(), _v]).sort((_a, _b) => _a[0] - _b[0]).map(_p => _p[1]);
export const R = (a, b) => a + (b - a) * rnd();
export const pick = a => a[Math.floor(rnd() * a.length)];

// To avoid repeating the same sentences, output each item from every category exactly once before reshuffling.
const bagsByList = new WeakMap();
const bagsByKey = new Map();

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