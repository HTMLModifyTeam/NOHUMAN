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