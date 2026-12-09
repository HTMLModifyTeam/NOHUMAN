export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const angDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
export const dist2 = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export const $ = id => document.getElementById(id);

export function resEl(card, cls, before) {
  const el = card.querySelector(`.${cls}`) ?? Object.assign(document.createElement('div'), { className: cls });
  before.before(el);
  return el;
}

export const ylerp = (t, a, b, from, to) => from + (to - from) * Math.min(1, Math.max(0, (t - a) / (b - a)));

export function faceTo(d, x, z, dt) {
  d.h += clamp(angDiff(Math.atan2(-(x - d.x), -(z - d.z)), d.h), -8 * dt, 8 * dt);
}

export function escH(s) {
  return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
}

export function defineSingleton(cls) {
  cls.getInstance = () => {
    if (!Object.hasOwn(cls, '_instance')) cls._instance = new cls();
    return cls._instance;
  };
}