'use strict';

const fs = require('node:fs');
const { GlobalFonts, setTextRenderer } = require('@napi-rs/canvas');
const { fromRoot } = require('./paths.cjs');

const FONT_FILES = [
  { file: 'CormorantGaramond.ttf', family: 'Cormorant Garamond', weight: 500, style: 'normal' },
  { file: 'CormorantGaramond-Italic.ttf', family: 'Cormorant Garamond', weight: 500, style: 'italic' },
  { file: 'DMSans.ttf', family: 'DM Sans', weight: 400, style: 'normal' },
  { file: 'DMSans-Italic.ttf', family: 'DM Sans', weight: 400, style: 'italic' },
  { file: 'DMMono-Regular.ttf', family: 'DM Mono', weight: 400, style: 'normal' },
  { file: 'DMMono-Medium.ttf', family: 'DM Mono', weight: 500, style: 'normal' },
];

let registered = false;

function registerFonts() {
  if (registered) return;
  setTextRenderer('portable');
  for (const font of FONT_FILES) {
    const fullPath = fromRoot('fonts', font.file);
    if (!fs.existsSync(fullPath)) {
      throw new Error(
        `Missing required font: fonts/${font.file}. Rebuilds need the vendored OFL files in fonts/.`
      );
    }
    const key = GlobalFonts.registerFromPath(fullPath, font.family, {
      weight: font.weight,
      style: font.style,
    });
    if (!key) {
      throw new Error(`Could not register font fonts/${font.file} as ${font.family}.`);
    }
  }
  registered = true;
}

function assertFontsPresent() {
  const missing = FONT_FILES.filter((font) => !fs.existsSync(fromRoot('fonts', font.file)));
  if (missing.length) {
    throw new Error(`Missing fonts: ${missing.map((font) => font.file).join(', ')}`);
  }
}

module.exports = { FONT_FILES, registerFonts, assertFontsPresent };
