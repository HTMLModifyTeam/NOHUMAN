export const $ = id => document.getElementById(id);

export function resEl(card, cls, before) {
  const el = card.querySelector(`.${cls}`) ?? Object.assign(document.createElement('div'), { className: cls });
  before.before(el);
  return el;
}

export function defineSingleton(cls) {
  cls.getInstance = () => {
    if (!Object.hasOwn(cls, '_instance')) cls._instance = new cls();
    return cls._instance;
  };
}