import { makeCanvas, canvasTex } from '../utils/CanvasUtils.js';

const TAU = Math.PI * 2;
const RED = '#E0392B';
const RED_DARK = '#B82216';

export function noHumanTexture() {
  const S = 256, C = S / 2, c = makeCanvas(S, S), g = c.getContext('2d');
  g.lineJoin = 'round';
  g.lineCap = 'round';

  // --- Disc: soft white-to-grey gradient so it isn't a flat sticker
  const disc = g.createRadialGradient(C - 30, C - 40, 20, C, C, 124);
  disc.addColorStop(0, '#ffffff');
  disc.addColorStop(1, '#e9e9e9');
  g.fillStyle = disc;
  g.beginPath();
  g.arc(C, C, 122, 0, TAU);
  g.fill();

  // --- Pictogram: standing figure (head, torso+arms, legs) in one dark tone
  g.fillStyle = '#151515';
  g.beginPath();
  g.arc(C, 62, 22, 0, TAU);                 // head
  g.fill();

  g.beginPath();                            // torso
  g.roundRect(C - 32, 92, 64, 74, 16);
  g.fill();

  g.beginPath();                            // arms, slightly angled outward
  g.roundRect(C - 54, 96, 17, 66, 8.5);
  g.roundRect(C + 37, 96, 17, 66, 8.5);
  g.fill();

  g.beginPath();                            // legs with a small gap
  g.roundRect(C - 29, 152, 26, 70, 9);
  g.roundRect(C + 3, 152, 26, 70, 9);
  g.fill();

  // --- Slash: white halo first (keeps it readable over the figure), then red
  g.save();
  g.beginPath();
  g.arc(C, C, 108, 0, TAU);
  g.clip();                                 // slash never pokes past the ring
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

  // --- Ring (drawn last so slash and ring merge cleanly)
  const rg = g.createLinearGradient(0, 0, S, S);
  rg.addColorStop(0, '#EE4A3B');
  rg.addColorStop(1, RED_DARK);
  g.strokeStyle = rg;
  g.lineWidth = 24;
  g.beginPath();
  g.arc(C, C, 108, 0, TAU);
  g.stroke();

  // --- Thin dark rim for definition at small sizes
  g.strokeStyle = 'rgba(0,0,0,0.25)';
  g.lineWidth = 2;
  g.beginPath();
  g.arc(C, C, 120.5, 0, TAU);
  g.stroke();

  return canvasTex(c);
}
