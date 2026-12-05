import { CanvasTexture, NearestFilter } from 'three';

export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function canvasTex(c) {
  const t = new CanvasTexture(c);
  t.anisotropy = 8;
  t.magFilter = t.minFilter = NearestFilter;
  return t;
}

export function textTex(w, h, draw) {
  const c = makeCanvas(w, h);
  draw(c.getContext('2d'), w, h);
  return canvasTex(c);
}