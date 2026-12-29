'use strict';

const fs = require('node:fs');
const { createCanvas, loadImage } = require('@napi-rs/canvas');
const { fromRoot } = require('./paths.cjs');
const { registerFonts } = require('./fonts.cjs');

async function sheet(sourceDir, outFile, title) {
  registerFonts();
  const cols = 3;
  const rows = 3;
  const thumbW = 320;
  const thumbH = 400;
  const gap = 16;
  const pad = 24;
  const header = 56;
  const canvas = createCanvas(
    pad * 2 + cols * thumbW + (cols - 1) * gap,
    pad * 2 + header + rows * thumbH + (rows - 1) * gap
  );
  const ctx = canvas.getContext('2d');
  ctx.lang = 'en';
  ctx.fillStyle = '#171F2B';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#F1E9DD';
  ctx.font = '500 28px "Cormorant Garamond"';
  ctx.fillText(title, pad, 40);

  for (let i = 0; i < 9; i += 1) {
    const img = await loadImage(fromRoot(sourceDir, `Studio-0${i + 1}.png`));
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = pad + col * (thumbW + gap);
    const y = pad + header + row * (thumbH + gap);
    ctx.drawImage(img, x, y, thumbW, thumbH);
  }
  fs.mkdirSync(require('node:path').dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, canvas.toBuffer('image/png'));
  console.log(`Wrote ${outFile}`);
}

async function main() {
  const outDir = process.argv[2] || fromRoot('dist');
  await sheet('edition', `${outDir}/contact-sheet-after.png`, 'Heidelberg edition · after');
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
