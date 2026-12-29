'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { fromRoot } = require('./paths.cjs');
const { assertFontsPresent } = require('./fonts.cjs');
const { renderAllPages } = require('./pages.cjs');
const content = require('./content.cjs');
const { toolkitHtml, galleryHtml, siteCss } = require('./html.cjs');

function writeFile(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, data);
}

function copyFile(from, to) {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
}

async function build() {
  assertFontsPresent();
  const dist = fromRoot('dist');
  fs.rmSync(dist, { recursive: true, force: true });
  fs.mkdirSync(fromRoot('dist', 'edition'), { recursive: true });
  fs.mkdirSync(fromRoot('dist', 'prompts'), { recursive: true });

  const pages = await renderAllPages();
  pages.forEach((buffer, index) => {
    const name = `Studio-0${index + 1}.png`;
    writeFile(fromRoot('dist', 'edition', name), buffer);
  });

  writeFile(fromRoot('dist', 'prompts', 'briefs.txt'), content.briefsText());
  writeFile(fromRoot('dist', 'prompts', 'field-guide.txt'), content.fieldGuideText());
  writeFile(fromRoot('dist', 'prompts', 'heidelberg.txt'), content.heidelbergText());
  writeFile(fromRoot('dist', 'Heidelberg-Links.html'), toolkitHtml());
  writeFile(fromRoot('dist', 'index.html'), galleryHtml());
  writeFile(fromRoot('dist', 'site.css'), siteCss());

  for (const name of fs.readdirSync(fromRoot('dist', 'edition'))) {
    copyFile(fromRoot('dist', 'edition', name), fromRoot('edition', name));
  }
  for (const name of ['briefs.txt', 'field-guide.txt', 'heidelberg.txt']) {
    copyFile(fromRoot('dist', 'prompts', name), fromRoot('prompts', name));
  }
  copyFile(fromRoot('dist', 'Heidelberg-Links.html'), fromRoot('Heidelberg-Links.html'));
  copyFile(fromRoot('dist', 'index.html'), fromRoot('index.html'));
  copyFile(fromRoot('dist', 'site.css'), fromRoot('site.css'));

  console.log('Built nine pages, prompts, gallery and toolkit into dist/ and the published files.');
}

build().catch((error) => {
  console.error(error.message || error);
  process.exitCode = 1;
});
