export let GAME = {
  phase: 'gate',
  sus: 0,
  playT: 0,
  updT: 0,
  ended: false,
  found: 0
};

const params = new URLSearchParams(location.search);
export const CONFIG = {
  MANUAL: params.get('manual'),
  SKIP: params.get('skip'),
  IS_TOUCH: matchMedia('(pointer: coarse)').matches,
  FREE_MODE: params.get('mode') !== 'choice',
}