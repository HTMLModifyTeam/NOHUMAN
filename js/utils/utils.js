export const $ = id => document.getElementById(id);

export function resEl(card, cls, before) {
  const el = card.querySelector(`.${cls}`) ?? Object.assign(document.createElement('div'), { className: cls });
  before.before(el);
  return el;
}

const ESCAPE = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;'
};

/**
 * @param {string} s 
 */
export const escH = s => String(s).replace(/[&<>"]/g, c => (ESCAPE)[c]);

/**
 * @param {number} t 
 */
export const mmss = t => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;

export function defineSingleton(cls) {
  cls.getInstance = () => {
    if (!Object.hasOwn(cls, '_instance')) cls._instance = new cls();
    return cls._instance;
  };
}