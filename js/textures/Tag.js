import { FAM } from '../data/AI.js';
import { canvasTex, makeCanvas } from '../utils/CanvasUtils.js';
import { TAU } from '../utils/MathUtils.js';

const CANVAS_WIDTH = 512;
const CANVAS_HEIGHT = 112;
const BASE_FONT_SIZE = 52;
const MAX_TEXT_WIDTH = 390;
const TAG_PADDING = 100;
const HEART_SPACING = 38;
const HEART_MARGIN = 8;
const FULL_CIRCLE = TAU;
const FONT_FAMILY = '"Arial Black","Segoe UI",sans-serif';
const DEFAULT_FAMILY_COLOR = '#8ED6E0';

const COLORS = Object.freeze({
  ink: '#111',
  paper: '#fff',
  heart: '#ff5a7a'
});

function heartPath(g, x, y, r) {
  const bottomY = y + r * 0.95;
  const dipY = y - r * 0.62;
  const sideY = y - r * 0.2;
  const lobeY = y - r * 1.55;
  const outerX = r * 1.7;
  const innerX = r * 1.05;

  g.beginPath();
  g.moveTo(x, bottomY);
  g.bezierCurveTo(x - outerX, sideY, x - innerX, lobeY, x, dipY);
  g.bezierCurveTo(x + innerX, lobeY, x + outerX, sideY, x, bottomY);
  g.closePath();
}

const toFont = size => `900 ${size}px ${FONT_FAMILY}`;

function fitText(g, text, maxWidth) {
  let size = BASE_FONT_SIZE;
  g.font = toFont(size);
  let width = g.measureText(text).width;

  if (width > maxWidth) {
    size = Math.floor((size * maxWidth) / width);
    g.font = toFont(size);
    width = g.measureText(text).width;
  }

  return width;
}

function fillRoundRect(g, color, x, y, w, h, radius) {
  g.fillStyle = color;
  g.beginPath();
  g.roundRect(x, y, w, h, radius);
  g.fill();
}

function drawFamilyBadge(g, color, x, y) {
  g.fillStyle = color;
  g.beginPath();
  g.arc(x, y, 15, 0, FULL_CIRCLE);
  g.fill();
  g.lineWidth = 6;
  g.strokeStyle = COLORS.ink;
  g.stroke();
}

function drawHeart(g, x, y) {
  heartPath(g, x, y, 17);
  g.fillStyle = COLORS.heart;
  g.fill();
  g.lineWidth = 5;
  g.strokeStyle = COLORS.ink;
  g.stroke();
}

export function tagTexture(name, fam, hearts = 0) {
  const canvas = makeCanvas(CANVAS_WIDTH, CANVAS_HEIGHT);
  const g = canvas.getContext('2d');
  const heartsWidth = hearts ? hearts * HEART_SPACING + HEART_MARGIN : 0;

  const textWidth = fitText(g, name, MAX_TEXT_WIDTH - heartsWidth);
  const tagWidth = textWidth + TAG_PADDING + heartsWidth;
  const left = (CANVAS_WIDTH - tagWidth) / 2;

  fillRoundRect(g, COLORS.ink, left, 6, tagWidth, 100, 18);
  fillRoundRect(g, COLORS.paper, left + 8, 14, tagWidth - 16, 84, 12);

  drawFamilyBadge(g, FAM[fam] || FAM.GEMINI || DEFAULT_FAMILY_COLOR, left + 44, 56);

  g.fillStyle = COLORS.ink;
  g.textAlign = 'left';
  g.textBaseline = 'middle';
  g.fillText(name, left + 70, 59);

  for (let i = 0; i < hearts; i++) {
    drawHeart(g, left + 70 + textWidth + 26 + i * HEART_SPACING, 58);
  }

  return canvasTex(canvas);
}