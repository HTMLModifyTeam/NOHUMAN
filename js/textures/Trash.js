import { textTex } from '../utils/CanvasUtils.js';

const FONT_FAMILY = '"Hiragino Maru Gothic ProN","Yu Gothic UI","Meiryo",sans-serif';

const COLOR = Object.freeze({
  white: '#ffffff',
  ink: '#111111',
  red: '#E2231A',
  gray: '#E5E7EB'
});

const CURSOR_POINTS = Object.freeze([
  [20, 10],
  [20, 100],
  [42, 80],
  [58, 116],
  [74, 108],
  [58, 74],
  [88, 74]
]);

const boldFont = size => `bold ${size}px ${FONT_FAMILY}`;

const paintRoundRect = (g, x, y, w, h, radius, fill, lineWidth) => {
  g.beginPath();
  g.roundRect(x, y, w, h, radius);
  g.fillStyle = fill;
  g.fill();
  g.lineWidth = lineWidth;
  g.strokeStyle = COLOR.ink;
  g.stroke();
};

const paintCenteredText = (g, text, x, y, maxWidth, size, color) => {
  g.fillStyle = color;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = boldFont(size);
  g.fillText(text, x, y, maxWidth);
};

let cursorTexture = null;

export function trashCurTex() {
  cursorTexture ??= textTex(128, 128, g => {
    g.beginPath();
    CURSOR_POINTS.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.closePath();
    g.fillStyle = COLOR.white;
    g.fill();
    g.lineWidth = 7;
    g.lineJoin = 'round';
    g.strokeStyle = COLOR.ink;
    g.stroke();
  });
  return cursorTexture;
}

export function trashDlgTex(T) {
  return textTex(640, 320, (g, w, h) => {
    paintRoundRect(g, 8, 8, w - 16, h - 16, 26, COLOR.white, 10);
    paintCenteredText(g, T.trashQ, w / 2, 100, w - 60, 52, COLOR.ink);

    const drawButton = (centerX, label, primary) => {
      paintRoundRect(g, centerX - 120, 180, 240, 92, 18, primary ? COLOR.red : COLOR.gray, 6);
      paintCenteredText(g, label, centerX, 228, 220, 48, primary ? COLOR.white : COLOR.ink);
    };

    drawButton(w / 2 - 150, T.trashYes, true);
    drawButton(w / 2 + 150, T.trashNo, false);
  });
}

export function stampTex(text) {
  return textTex(256, 256, (g, w, h) => {
    g.translate(w / 2, h / 2);
    g.rotate(-0.18);
    g.strokeStyle = COLOR.red;
    g.lineWidth = 14;
    g.strokeRect(-104, -70, 208, 140);
    paintCenteredText(g, text, 0, 6, 190, 84, COLOR.red);
  });
}