import { ALL_TX as TX } from '../data/TX.js';
import { makeCanvas, canvasTex } from '../utils/CanvasUtils.js';

// FONT was referenced but never defined in the original; define it here.
const FONT = '"Segoe UI","Helvetica Neue",Arial,sans-serif';
const TITLE_FONT = '"Arial Black","Segoe UI",sans-serif';

const W = 1024, H = 208;
const SAFE_W = 740;   // 両側の柱に隠れない幅 (area not covered by the side pillars)
const CX = W / 2;

// Deterministic PRNG so the grime looks identical on every load.
function rng(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

// Shrink the font until the text fits, instead of squashing the glyphs.
function fitFont(g, text, weight, family, size, maxW, minSize = 20) {
  for (let s = size; s >= minSize; s -= 2) {
    g.font = `${weight} ${s}px ${family}`;
    if (g.measureText(text).width <= maxW) return s;
  }
  g.font = `${weight} ${minSize}px ${family}`;
  return minSize;
}

function hazardBand(g, y, h) {
  g.save();
  g.beginPath();
  g.rect(0, y, W, h);
  g.clip();
  g.fillStyle = '#F2B705';
  g.fillRect(0, y, W, h);
  g.fillStyle = '#1b1b1b';
  const step = 36;
  for (let x = -h * 2; x < W + h * 2; x += step * 2) {
    g.beginPath();
    g.moveTo(x, y + h);
    g.lineTo(x + step, y + h);
    g.lineTo(x + step + h, y);
    g.lineTo(x + h, y);
    g.closePath();
    g.fill();
  }
  // soft shading so the band doesn't look flat
  const sh = g.createLinearGradient(0, y, 0, y + h);
  sh.addColorStop(0, 'rgba(255,255,255,0.18)');
  sh.addColorStop(1, 'rgba(0,0,0,0.18)');
  g.fillStyle = sh;
  g.fillRect(0, y, W, h);
  g.restore();
}

function rivet(g, x, y) {
  const r = g.createRadialGradient(x - 2, y - 2, 1, x, y, 7);
  r.addColorStop(0, '#f4f4f4');
  r.addColorStop(1, '#6b6b6b');
  g.fillStyle = r;
  g.beginPath();
  g.arc(x, y, 6, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.35)';
  g.lineWidth = 1;
  g.stroke();
}

export function gateSignTexture() {
  const c = makeCanvas(W, H), g = c.getContext('2d');
  const rand = rng(1337);

  // --- Panel background: warm off-white metal with a subtle vertical gradient
  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#fdfbf4');
  bg.addColorStop(1, '#e6e1d3');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);

  // --- Grime / speckle
  for (let i = 0; i < 700; i++) {
    const a = rand() * 0.07;
    g.fillStyle = rand() > 0.5 ? `rgba(60,50,30,${a})` : `rgba(255,255,255,${a * 1.5})`;
    g.fillRect(rand() * W, rand() * H, 1 + rand() * 2.5, 1 + rand() * 2.5);
  }
  // faint vertical streaks (rain runs)
  for (let i = 0; i < 18; i++) {
    const x = rand() * W, len = 30 + rand() * 80, y0 = 20 + rand() * 60;
    const sg = g.createLinearGradient(0, y0, 0, y0 + len);
    sg.addColorStop(0, 'rgba(70,55,30,0.07)');
    sg.addColorStop(1, 'rgba(70,55,30,0)');
    g.fillStyle = sg;
    g.fillRect(x, y0, 2, len);
  }

  // --- Hazard bands top & bottom
  hazardBand(g, 0, 18);
  hazardBand(g, H - 18, 18);

  // --- Inner red frame
  g.strokeStyle = '#E0392B';
  g.lineWidth = 4;
  g.strokeRect(10, 28, W - 20, H - 56);

  // --- Rivets in the corners of the frame
  [[30, 46], [W - 30, 46], [30, H - 46], [W - 30, H - 46]].forEach(([x, y]) => rivet(g, x, y));

  g.textAlign = 'center';
  g.textBaseline = 'middle';

  // --- Title (auto-fit, with dark offset shadow + light outline for punch)
  const title = 'NO HUMANS ALLOWED';
  const ts = fitFont(g, title, '900', TITLE_FONT, 84, SAFE_W);
  const ty = 82;
  g.fillStyle = 'rgba(0,0,0,0.22)';
  g.fillText(title, CX + 3, ty + 4);
  g.lineJoin = 'round';
  g.lineWidth = Math.max(4, ts * 0.06);
  g.strokeStyle = '#fff';
  g.strokeText(title, CX, ty);
  const tg = g.createLinearGradient(0, ty - ts / 2, 0, ty + ts / 2);
  tg.addColorStop(0, '#F0493A');
  tg.addColorStop(1, '#B82216');
  g.fillStyle = tg;
  g.fillText(title, CX, ty);

  // --- Divider with centered diamond
  const dy = 124;
  g.strokeStyle = '#111';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(CX - SAFE_W / 2 + 40, dy);
  g.lineTo(CX - 14, dy);
  g.moveTo(CX + 14, dy);
  g.lineTo(CX + SAFE_W / 2 - 40, dy);
  g.stroke();
  g.fillStyle = '#E0392B';
  g.beginPath();
  g.moveTo(CX, dy - 7);
  g.lineTo(CX + 8, dy);
  g.lineTo(CX, dy + 7);
  g.lineTo(CX - 8, dy);
  g.closePath();
  g.fill();

  // --- Subtitle (auto-fit)
  const sub = TX.gateSub;
  fitFont(g, sub, 'bold', FONT, 40, SAFE_W);
  g.fillStyle = '#161616';
  g.fillText(sub, CX, 156);

  // --- Edge vignette to seat the sign in the scene
  const vg = g.createRadialGradient(CX, H / 2, H * 0.6, CX, H / 2, W * 0.62);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.18)');
  g.fillStyle = vg;
  g.fillRect(0, 0, W, H);

  return canvasTex(c);
}