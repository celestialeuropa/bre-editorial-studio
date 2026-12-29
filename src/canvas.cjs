'use strict';

const { createCanvas, loadImage } = require('@napi-rs/canvas');
const { palette } = require('./content.cjs');
const { registerFonts } = require('./fonts.cjs');
const { fromRoot } = require('./paths.cjs');

const WIDTH = 800;
const HEIGHT = 1000;
const SCALE = 2;

const THEMES = {
  midnight: {
    background: palette.midnight,
    ink: palette.ivory,
    accent: palette.champagne,
    gold: palette.gold,
    rule: palette.rule,
    muted: palette.muted,
    header: palette.ivory,
  },
  ivory: {
    background: palette.amalfiIvory,
    ink: palette.navy,
    accent: palette.cobalt,
    gold: palette.marine,
    rule: palette.slate,
    muted: '#3D4C6B',
    header: palette.navy,
  },
};

class OverflowError extends Error {
  constructor(message) {
    super(message);
    this.name = 'OverflowError';
  }
}

function createStudio(pageNumber, themeName = 'midnight') {
  registerFonts();
  const theme = THEMES[themeName];
  if (!theme) throw new Error(`Unknown theme: ${themeName}`);

  const canvas = createCanvas(WIDTH * SCALE, HEIGHT * SCALE);
  const ctx = canvas.getContext('2d');
  ctx.scale(SCALE, SCALE);
  ctx.lang = 'en';
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.textBaseline = 'alphabetic';

  const imageCache = new Map();

  function setFont(size, family, style = '', weight = '') {
    const prefix = [style, weight].filter(Boolean).join(' ');
    ctx.font = `${prefix} ${size}px "${family}"`.trim();
  }

  function measure(text, size, family, style = '', weight = '') {
    setFont(size, family, style, weight);
    return ctx.measureText(text).width;
  }

  function assertFits(text, maxWidth, size, family, style = '', weight = '') {
    if (maxWidth == null) return;
    const width = measure(text, size, family, style, weight);
    if (width > maxWidth + 0.5) {
      throw new OverflowError(
        `Text overflow on page ${String(pageNumber).padStart(2, '0')}: "${text}" is ${width.toFixed(1)}px wide, max ${maxWidth}px.`
      );
    }
  }

  function fill(color) {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
  }

  function rect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }

  function strokeRect(x, y, w, h, color, lineWidth = 1) {
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.strokeRect(x + lineWidth / 2, y + lineWidth / 2, w - lineWidth, h - lineWidth);
  }

  function line(y, x = 48, w = 704, color = theme.rule) {
    rect(x, y, w, 1, color);
  }

  function text(value, x, y, options = {}) {
    const {
      size = 22,
      family = 'DM Sans',
      color = theme.ink,
      maxWidth,
      style = '',
      weight = '',
    } = options;
    assertFits(value, maxWidth, size, family, style, weight);
    setFont(size, family, style, weight);
    ctx.fillStyle = color;
    ctx.fillText(value, x, y);
    return measure(value, size, family, style, weight);
  }

  function label(value, x, y, color = theme.accent, maxWidth) {
    return text(value, x, y, {
      size: 16,
      family: 'DM Mono',
      color,
      maxWidth,
      weight: '500',
    });
  }

  function wrap(value, maxWidth, size, family = 'DM Sans', style = '', weight = '') {
    const words = String(value).split(/\s+/).filter(Boolean);
    const lines = [];
    let current = '';
    for (const word of words) {
      assertFits(word, maxWidth, size, family, style, weight);
      const next = current ? `${current} ${word}` : word;
      if (measure(next, size, family, style, weight) > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = next;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function paragraph(value, x, y, maxWidth, options = {}) {
    const { size = 22, family = 'DM Sans', color = theme.ink, leading = 1.35, style = '', weight = '' } = options;
    const lines = wrap(value, maxWidth, size, family, style, weight);
    lines.forEach((entry, index) => {
      text(entry, x, y + index * size * leading, { size, family, color, maxWidth, style, weight });
    });
    return y + lines.length * size * leading;
  }

  function headline(value, x, y, size = 52, maxWidth = 704, color = theme.ink) {
    return text(value, x, y, {
      size,
      family: 'Cormorant Garamond',
      color,
      maxWidth,
      weight: '500',
    });
  }

  function coverHeadline(parts, x, y, size = 64, maxWidth = 704) {
    let cursor = x;
    let remaining = maxWidth;
    for (const part of parts) {
      const style = part.italic ? 'italic' : '';
      const color = part.italic ? theme.accent : theme.ink;
      const width = text(part.text, cursor, y, {
        size,
        family: 'Cormorant Garamond',
        color,
        maxWidth: remaining,
        style,
        weight: '500',
      });
      cursor += width;
      remaining -= width;
    }
  }

  async function image(name) {
    if (!imageCache.has(name)) {
      imageCache.set(name, await loadImage(fromRoot('assets', name)));
    }
    return imageCache.get(name);
  }

  function drawCover(img, crop, x, y, w, h) {
    const [sx, sy, sw, sh] = crop;
    const scale = Math.max(w / sw, h / sh);
    const dw = sw * scale;
    const dh = sh * scale;
    const dx = x + (w - dw) / 2;
    const dy = y + (h - dh) / 2;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
    ctx.restore();
  }

  async function drawAsset(assetName, crop, x, y, w, h) {
    const img = await image(assetName);
    if (crop) drawCover(img, crop, x, y, w, h);
    else ctx.drawImage(img, x, y, w, h);
  }

  async function drawArch(assetName, crop, x, y, w, h = w) {
    const img = await image(assetName);
    ctx.save();
    ctx.beginPath();
    ctx.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.closePath();
    ctx.clip();
    drawCover(img, crop, x, y, w, h);
    ctx.restore();
    ctx.strokeStyle = theme.gold;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.closePath();
    ctx.stroke();
  }

  function header() {
    line(30, 48, 704, theme.gold);
    label('BRE   /   FIELD NOTES', 48, 54, theme.header, 250);
    label('NOTION   ×   DESIGN', 310, 54, theme.accent, 200);
    label(`HEIDELBERG / ${String(pageNumber).padStart(2, '0')}`, 590, 54, theme.header, 162);
    line(66);
  }

  function footer() {
    line(948, 48, 704, theme.gold);
    label('BRE EDITORIAL STUDIO', 48, 974, theme.header, 260);
    for (let i = 1; i <= 9; i += 1) {
      rect(318 + i * 18, 966, 12, 3, i === pageNumber ? theme.accent : theme.rule);
    }
    label(`${String(pageNumber).padStart(2, '0')}   /   09`, 628, 974, theme.accent, 124);
  }

  function begin() {
    fill(theme.background);
    header();
    footer();
  }

  function toBuffer() {
    return canvas.toBuffer('image/png');
  }

  return {
    canvas,
    ctx,
    theme,
    WIDTH,
    HEIGHT,
    begin,
    fill,
    rect,
    strokeRect,
    line,
    text,
    label,
    wrap,
    paragraph,
    headline,
    coverHeadline,
    drawAsset,
    drawArch,
    image,
    toBuffer,
    measure,
  };
}

module.exports = { WIDTH, HEIGHT, SCALE, THEMES, OverflowError, createStudio };
