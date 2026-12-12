import { paintCity } from '../city/city.js';
import { canvasTex, makeCanvas } from '../utils/CanvasUtils.js';
import { TAU } from '../utils/MathUtils.js';

const TEXTURE_SIZE = 3840;
export const WORLD_SIZE = 120;
const PIXELS_PER_UNIT = TEXTURE_SIZE / WORLD_SIZE;
const HALF_WORLD = WORLD_SIZE / 2;
const FONT_FAMILY = '"Arial Black","Segoe UI",sans-serif';
const FULL_CIRCLE = TAU;

const PX = v => (v + HALF_WORLD) * PIXELS_PER_UNIT;
const PL = v => v * PIXELS_PER_UNIT;

const COLORS = Object.freeze({
  road: '#9DA3A8',
  white: '#fff',
  gate: '#E0392B',
  checkerDark: '#2A2D30',
  grid: 'rgba(0,0,0,0.07)',
  joint: 'rgba(255,255,255,0.42)',
  label: 'rgba(255,255,255,0.92)'
});

const TOKENS = Object.freeze([
  [4.4, 8.6, '1'],
  [5.5, 8.6, '0'],
  [6.3, 8.1, '1'],
  [6.3, 9.1, '1'],
  [7.4, 8.6, '0'],
  [8.2, 8.1, '1'],
  [8.2, 9.1, '0']
]);

const LANE_LINES_Z = Object.freeze([-14.85, -13.0, -11.15, -9.3]);

const groundCanvas = makeCanvas(TEXTURE_SIZE, TEXTURE_SIZE);
export const groundTex = canvasTex(groundCanvas);

function fillWorldRect(g, color, x, y, w, h) {
  g.fillStyle = color;
  g.fillRect(PX(x), PX(y), PL(w), PL(h));
}

function strokeLine(g, x1, y1, x2, y2) {
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.stroke();
}

function paintBackground(g, S) {
  g.fillStyle = S.outer;
  g.fillRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);

  g.strokeStyle = COLORS.grid;
  g.lineWidth = 3;
  for (let v = -HALF_WORLD; v <= HALF_WORLD; v += 2) {
    strokeLine(g, PX(v), 0, PX(v), TEXTURE_SIZE);
    strokeLine(g, 0, PX(v), TEXTURE_SIZE, PX(v));
  }
}

function paintRoad(g, S) {
  g.fillStyle = S.walk;
  g.fillRect(0, PX(18.2), TEXTURE_SIZE, PL(2.3));

  g.fillStyle = COLORS.road;
  g.fillRect(0, PX(20.5), TEXTURE_SIZE, PL(6.5));

  g.fillStyle = COLORS.white;
  for (let x = -HALF_WORLD; x < HALF_WORLD; x += 4) g.fillRect(PX(x), PX(23.65), PL(2), PL(0.2));
}

function paintPark(g, S) {
  for (let i = 0; i < 44; i += 2) fillWorldRect(g, S.lawn[(i / 2) % 2], -22 + i, -17, 2, 34);

  fillWorldRect(g, S.floor, -20, -15.7, 40, 30.6);
  fillWorldRect(g, S.floor, -2.4, 14, 4.8, 4.2);

  g.strokeStyle = COLORS.joint;
  g.lineWidth = 3;
  for (let x = -20; x <= 20; x += 4) strokeLine(g, PX(x), PX(-15.7), PX(x), PX(14.9));
  for (let z = -15.7; z <= 15; z += 4) strokeLine(g, PX(-20), PX(z), PX(20), PX(z));

  fillWorldRect(g, COLORS.gate, -2.4, 17.75, 4.8, 0.22);
}

function paintBenchmarkTrack(g, S) {
  const trackHeight = 5.55;
  const checkerRows = 18;
  const checkerCols = 2;
  const cellW = PL(0.32);
  const cellH = PL(trackHeight / checkerRows);

  fillWorldRect(g, S.lane, -19.5, -15.2, 39, 6.2);

  g.fillStyle = COLORS.white;
  for (const z of LANE_LINES_Z) {
    g.fillRect(PX(-18.5), PX(z) - 3, PL(37), 6);
  }
  g.fillRect(PX(-17) + PL(0.45), PX(-14.85), 7, PL(trackHeight));

  for (let row = 0; row < checkerRows; row++) {
    for (let col = 0; col < checkerCols; col++) {
      g.fillStyle = (row + col) % 2 ? COLORS.white : COLORS.checkerDark;
      g.fillRect(PX(17.5) + col * cellW, PX(-14.85) + row * cellH, cellW, cellH);
    }
  }
}

function paintSandbox(g, S) {
  fillWorldRect(g, S.sand, -14, -1.5, 8, 7);
}

function paintTokens(g) {
  g.strokeStyle = COLORS.white;
  g.fillStyle = COLORS.white;
  g.lineWidth = 6;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `900 ${PL(0.5)}px ${FONT_FAMILY}`;

  for (const [x, z, bit] of TOKENS) {
    g.beginPath();
    g.arc(PX(x), PX(z), PL(0.42), 0, FULL_CIRCLE);
    g.stroke();
    g.fillText(bit, PX(x), PX(z) + 2);
  }
}

function paintFloorLabel(g) {
  g.fillStyle = COLORS.label;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `900 ${PL(1.5)}px ${FONT_FAMILY}`;
  g.fillText('AI ONLY', PX(0), PX(13.2));
}

export function paintGround(S) {
  const g = groundCanvas.getContext('2d');

  paintBackground(g, S);
  paintRoad(g, S);
  paintPark(g, S);
  paintBenchmarkTrack(g, S);
  paintSandbox(g, S);
  paintTokens(g);
  paintFloorLabel(g);
  paintCity(g, S, PX, PL);

  groundTex.needsUpdate = true;
}