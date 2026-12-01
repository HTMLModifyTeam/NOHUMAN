const params = new URLSearchParams(location.search);
let seed = params.has('manual') ? 20261116 : (crypto.getRandomValues(new Uint32Array(1))[0] | 0);
export function rnd() {
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export const R = (a, b) => a + (b - a) * rnd();
export const pick = a => a[Math.floor(rnd() * a.length)];
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const angDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
export const dist2 = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export const headingToward = (from, to) => Math.atan2(from.x - to.x, from.z - to.z);
export const $ = id => document.getElementById(id);

export function resEl(card, cls, before) {
  const el = card.querySelector(`.${cls}`) ?? Object.assign(document.createElement('div'), { className: cls });
  before.before(el);
  return el;
}