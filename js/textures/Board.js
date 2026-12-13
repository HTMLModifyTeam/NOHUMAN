import { FONT } from '../data/data.js';
import { ALL_TX as TX } from '../data/TX.js';
import { canvasTex, makeCanvas } from '../utils/CanvasUtils.js';
import { TAU } from '../utils/MathUtils.js';

const W = 512, H = 332, BORDER = 8;
const INNER_W = W - BORDER * 2, INNER_H = H - BORDER * 2;
const CX = W / 2;

const COLOR = {
  ink: '#111',
  paper: '#fff',
  alert: '#E0392B',
  header: '#5D6A73',
  muted: '#555',
};

/** Rounded rect with fallback for browsers lacking ctx.roundRect. */
function roundRectPath(g, x, y, w, h, r) {
  if (g.roundRect) return g.roundRect(x, y, w, h, r);
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

/** Draw text, shrinking the font until it fits maxW (instead of squashing glyphs). */
function fitText(g, text, x, y, maxW, makeFont, size, minSize = 10) {
  text = String(text ?? '');
  g.font = makeFont(size);
  while (size > minSize && g.measureText(text).width > maxW) {
    g.font = makeFont(--size);
  }
  g.fillText(text, x, y);
}

function drawFrame(g) {
  g.fillStyle = COLOR.ink;
  g.fillRect(0, 0, W, H);
  g.fillStyle = COLOR.paper;
  g.fillRect(BORDER, BORDER, INNER_W, INNER_H);
}

function drawCameraIcon(g) {
  g.fillStyle = COLOR.ink;
  // body
  g.beginPath();
  roundRectPath(g, 46, 136, 112, 66, 10);
  g.fill();
  // lens
  g.beginPath();
  g.moveTo(158, 154);
  g.lineTo(202, 130);
  g.lineTo(202, 208);
  g.lineTo(158, 184);
  g.closePath();
  g.fill();
  // stand
  g.fillRect(94, 202, 14, 40);
  g.fillRect(74, 240, 54, 12);
  // recording light
  g.fillStyle = COLOR.alert;
  g.beginPath();
  g.arc(72, 156, 9, 0, TAU);
  g.fill();
}

function drawWarning(g) {
  g.textAlign = 'center';
  g.fillStyle = COLOR.alert;
  g.fillRect(BORDER, BORDER, INNER_W, 74);
  g.fillStyle = COLOR.paper;
  g.font = '900 40px "Arial Black","Segoe UI",sans-serif';
  g.fillText('WARNING', CX, 47);

  drawCameraIcon(g);

  g.fillStyle = COLOR.ink;
  g.textAlign = 'left';
  fitText(g, TX.warnBig, 222, 168, 270, s => `bold ${s}px ${FONT}`, TX.warnSize);
  g.font = 'bold 22px "Segoe UI",sans-serif';
  g.fillText('HUMAN DETECTION', 224, 224);
  g.fillText('IN PROGRESS', 224, 252);
}

function drawInfo(g, lines) {
  const [main = '', sub = '', header = ''] = lines ?? [];
  const maxW = 470;
  g.textAlign = 'center';

  g.fillStyle = COLOR.header;
  g.fillRect(BORDER, BORDER, INNER_W, 54);
  g.fillStyle = COLOR.paper;
  fitText(g, header, CX, 36, maxW, s => `bold ${s}px "Consolas","Segoe UI",monospace`, 26);

  g.fillStyle = COLOR.ink;
  fitText(g, main, CX, 150, maxW, s => `bold ${s}px ${FONT}`, 46);

  g.fillStyle = COLOR.muted;
  fitText(g, sub, CX, 238, maxW, s => `${s}px ${FONT}`, 28);
}

/**
 * Build a signage-board texture.
 * @param {string[]} lines  [main, sub, header] (ignored when warn is true)
 * @param {boolean} warn    render the "WARNING" variant
 * NOTE: returns a new texture each call; cache it or dispose() the old one
 * if you call this repeatedly.
 */
export default function boardTexture(lines, warn = false) {
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  g.textBaseline = 'middle';

  drawFrame(g);
  if (warn) drawWarning(g);
  else drawInfo(g, lines);

  return canvasTex(c);
}