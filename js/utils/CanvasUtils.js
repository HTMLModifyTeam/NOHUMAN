import { CanvasTexture, NearestFilter } from 'three';

/**
 * Default font stack used for canvas text rendering.
 * @type {string}
 */
export const CANVAS_FONT = '"Arial Black","Segoe UI",sans-serif';

/**
 * Creates a canvas element with the specified dimensions.
 * @param {number} w - Canvas width in pixels.
 * @param {number} h - Canvas height in pixels.
 * @returns {HTMLCanvasElement} The created canvas element.
 */
export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

/**
 * Creates a Three.js texture from a canvas element.
 * Configures anisotropic filtering and nearest-neighbor scaling.
 * @param {HTMLCanvasElement} c - Source canvas element.
 * @returns {CanvasTexture} The generated canvas texture.
 */
export function canvasTex(c) {
  const t = new CanvasTexture(c);
  t.anisotropy = 8;
  t.generateMipmaps = false;
  t.magFilter = t.minFilter = NearestFilter;
  return t;
}

/**
 * Creates a canvas, draws content onto it, and converts it into a texture.
 * @param {number} w - Canvas width in pixels.
 * @param {number} h - Canvas height in pixels.
 * @param {(ctx: CanvasRenderingContext2D, w: number, h: number) => void} draw - Callback used to draw onto the canvas.
 * @returns {CanvasTexture} The generated canvas texture.
 */
export function textTex(w, h, draw) {
  const c = makeCanvas(w, h);
  draw(c.getContext('2d'), w, h);
  return canvasTex(c);
}