import { canvasTex, makeCanvas } from '../utils/CanvasUtils.js';
import { FONT } from '../data/data.js';

const BUBBLE = {
  canvasWidth: 512,
  canvasHeight: 224,
  fontSize: 36,
  lineHeight: 46,
  maxLines: 3,
  maxTextWidth: 420,
  maxWidth: 500,
  paddingX: 28,
  paddingY: 15,
  bottomMargin: 36,
  dark: '#111',
  light: '#fff',
};

const bubbleCache = new Map();

function wrapText(ctx, text, maxWidth) {
  const lines = [];
  let line = '';

  for (const token of text.split(/(\s+)/)) {
    const isWord = token.trim() !== '';

    if (isWord && line.trim() && ctx.measureText(line + token).width > maxWidth) {
      lines.push(line.trim());
      line = token;
    } else line += token;
  }

  if (line.trim()) lines.push(line.trim());
  return lines;
}

function fillBubbleShape(ctx, { color, x, y, width, height, radius, tailHalfWidth, tailBaseY, tailTipY }) {
  const centerX = BUBBLE.canvasWidth / 2;

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(centerX - tailHalfWidth, tailBaseY);
  ctx.lineTo(centerX + tailHalfWidth, tailBaseY);
  ctx.lineTo(centerX, tailTipY);
  ctx.fill();
}

export default function bubbleTexture(text) {
  const cached = bubbleCache.get(text);
  if (cached) return cached;

  const { canvasWidth, canvasHeight, lineHeight, paddingX, paddingY } = BUBBLE;
  const canvas = makeCanvas(canvasWidth, canvasHeight);
  const ctx = canvas.getContext('2d');
  ctx.font = `bold ${BUBBLE.fontSize}px ${FONT}`;

  const lines = wrapText(ctx, text, BUBBLE.maxTextWidth).slice(0, BUBBLE.maxLines);
  const textWidth = Math.max(0, ...lines.map((line) => ctx.measureText(line).width));
  const width = Math.min(BUBBLE.maxWidth, textWidth + paddingX * 2);
  const height = lines.length * lineHeight + paddingY * 2;
  const x = (canvasWidth - width) / 2;
  const y = canvasHeight - BUBBLE.bottomMargin - height;

  fillBubbleShape(ctx, {
    color: BUBBLE.dark,
    x: x - 6,
    y: y - 6,
    width: width + 12,
    height: height + 12,
    radius: 16,
    tailHalfWidth: 26,
    tailBaseY: y + height,
    tailTipY: canvasHeight - 2,
  });

  fillBubbleShape(ctx, {
    color: BUBBLE.light,
    x,
    y,
    width,
    height,
    radius: 11,
    tailHalfWidth: 16,
    tailBaseY: y + height - 2,
    tailTipY: canvasHeight - 14,
  });

  ctx.fillStyle = BUBBLE.dark;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  lines.forEach((line, index) => {
    const lineY = y + paddingY + lineHeight / 2 + index * lineHeight;
    ctx.fillText(line, canvasWidth / 2, lineY, width - 30);
  });

  const texture = canvasTex(canvas);
  bubbleCache.set(text, texture);
  return texture;
}