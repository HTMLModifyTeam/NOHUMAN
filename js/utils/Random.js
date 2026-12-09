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

export const shuffled = (arr) => shuffle([...arr]);
export const R = (a, b) => a + (b - a) * rnd();
export const pick = a => a[Math.floor(rnd() * a.length)];