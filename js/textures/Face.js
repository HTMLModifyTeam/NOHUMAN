import { TAU } from '../utils/MathUtils.js';

const FACE_SIZE = 96;
const INK = '#111';
const SKIN = '#F4F1EA';
const VISOR_BODY = '#2B3238';
const EYE_X = [38, 58];
const DEFAULT_LOOK = Object.freeze({ acc: 'none', eyes: 'dot', col: '#888' });

function drawShape(g, trace, fill) {
  g.beginPath();
  trace();
  if (fill) {
    g.fillStyle = fill;
    g.fill();
  }
  g.stroke();
}

const BEHIND_FACE = {
  scarf(g, col) {
    drawShape(g, () => g.rect(26, 78, 44, 14), col);
  },
  headphones(g) {
    drawShape(g, () => g.arc(48, 50, 36, Math.PI, 0));
  },
};

const OVER_FACE = {
  cap(g, col) {
    drawShape(g, () => {
      g.arc(48, 52, 30, Math.PI * 1.05, Math.PI * 1.95);
      g.closePath();
    }, col);
    drawShape(g, () => g.ellipse(34, 40, 18, 5, -0.15, 0, TAU), col);
  },
  headphones(g, col) {
    for (const x of [16, 80]) {
      drawShape(g, () => g.ellipse(x, 54, 7, 11, 0, 0, TAU), col);
    }
  },
  antenna(g, col) {
    drawShape(g, () => {
      g.moveTo(58, 23);
      g.lineTo(62, 8);
    });
    drawShape(g, () => g.arc(62, 8, 5, 0, TAU), col);
  },
  bow(g, col) {
    drawShape(g, () => {
      g.moveTo(66, 28);
      g.lineTo(56, 20);
      g.lineTo(56, 36);
      g.closePath();
      g.moveTo(66, 28);
      g.lineTo(76, 20);
      g.lineTo(76, 36);
      g.closePath();
    }, col);
  },
};

const AFTER_EYES = {
  glasses(g) {
    g.lineWidth = 3;
    for (const x of EYE_X) drawShape(g, () => g.arc(x, 54, 8, 0, TAU));
    drawShape(g, () => {
      g.moveTo(46, 53);
      g.lineTo(50, 53);
    });
  },
  visor(g, col) {
    g.fillStyle = VISOR_BODY;
    g.fillRect(24, 47, 48, 13);
    g.fillStyle = col;
    g.fillRect(30, 52, 36, 3);
  },
};

function drawEyes(g, style) {
  g.fillStyle = INK;
  for (const x of EYE_X) {
    g.beginPath();
    if (style === 'sleepy') g.ellipse(x, 54, 5, 2, 0, 0, TAU);
    else g.arc(x, 54, style === 'big' ? 5.5 : 4, 0, TAU);
    g.fill();
  }
}

// The face to display when an item is selected in the relationship chart (uses the same accessories and eyes as the doll)
export default function faceCanvas(d) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = FACE_SIZE;
  canvas.className = 'face';

  const g = canvas.getContext('2d');
  const { acc, eyes, col } = d?.look ?? DEFAULT_LOOK;

  g.lineWidth = 4;
  g.strokeStyle = INK;
  g.lineJoin = 'round';

  BEHIND_FACE[acc]?.(g, col);
  drawShape(g, () => g.arc(48, 52, 30, 0, TAU), SKIN);
  OVER_FACE[acc]?.(g, col);

  if (acc !== 'visor') drawEyes(g, eyes);
  AFTER_EYES[acc]?.(g, col);

  return canvas;
}