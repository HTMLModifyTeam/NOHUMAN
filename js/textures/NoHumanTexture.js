import { makeCanvas, canvasTex } from '../utils/CanvasUtils.js';
import { TAU } from '../utils/MathUtils.js';

const RED = '#E0392B';
const RED_DARK = '#B82216';

export function noHumanTexture() {
  const S = 256, C = S / 2, c = makeCanvas(S, S), g = c.getContext('2d');
  g.lineJoin = 'round';
  g.lineCap = 'round';

  const disc = g.createRadialGradient(C - 30, C - 40, 20, C, C, 124);
  disc.addColorStop(0, '#ffffff');
  disc.addColorStop(1, '#e9e9e9');
  g.fillStyle = disc;
  g.beginPath();
  g.arc(C, C, 122, 0, TAU);
  g.fill();

  g.fillStyle = '#151515';
  g.beginPath();
  g.arc(C, 62, 22, 0, TAU);
  g.fill();

  g.beginPath();
  g.roundRect(C - 32, 92, 64, 74, 16);
  g.fill();

  g.beginPath();
  g.roundRect(C - 54, 96, 17, 66, 8.5);
  g.roundRect(C + 37, 96, 17, 66, 8.5);
  g.fill();

  g.beginPath();
  g.roundRect(C - 29, 152, 26, 70, 9);
  g.roundRect(C + 3, 152, 26, 70, 9);
  g.fill();

  g.save();
  g.beginPath();
  g.arc(C, C, 108, 0, TAU);
  g.clip();
  const d = 108 / Math.SQRT2;
  g.lineCap = 'butt';
  g.strokeStyle = '#fff';
  g.lineWidth = 36;
  g.beginPath();
  g.moveTo(C - d - 10, C - d - 10);
  g.lineTo(C + d + 10, C + d + 10);
  g.stroke();

  const sg = g.createLinearGradient(C - d, C - d, C + d, C + d);
  sg.addColorStop(0, RED);
  sg.addColorStop(1, RED_DARK);
  g.strokeStyle = sg;
  g.lineWidth = 24;
  g.beginPath();
  g.moveTo(C - d - 10, C - d - 10);
  g.lineTo(C + d + 10, C + d + 10);
  g.stroke();
  g.restore();

  const rg = g.createLinearGradient(0, 0, S, S);
  rg.addColorStop(0, '#EE4A3B');
  rg.addColorStop(1, RED_DARK);
  g.strokeStyle = rg;
  g.lineWidth = 24;
  g.beginPath();
  g.arc(C, C, 108, 0, TAU);
  g.stroke();

  g.strokeStyle = 'rgba(0,0,0,0.25)';
  g.lineWidth = 2;
  g.beginPath();
  g.arc(C, C, 120.5, 0, TAU);
  g.stroke();

  return canvasTex(c);
}
