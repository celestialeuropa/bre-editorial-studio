'use strict';

const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { ROOT, fromRoot } = require('./src/paths.cjs');
const { assertFontsPresent, FONT_FILES } = require('./src/fonts.cjs');
const content = require('./src/content.cjs');

const SKIP_DIRS = new Set(['.git', 'node_modules', 'dist']);

const PRIVATE_PATTERNS = [
  { name: 'private Notion path', regex: /notion\.(so|site)\/[^\s"'<>]+/i },
  { name: 'Notion workspace path', regex: /notion\.com\/(?!$)[^\s"'<>]+/i },
  { name: 'Google Drive link', regex: /drive\.google\.com\//i },
  { name: 'Google Docs link', regex: /docs\.google\.com\//i },
  { name: 'email address', regex: /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i },
  { name: 'GitHub personal access token', regex: /github_pat_[A-Za-z0-9_]{20,}/ },
  { name: 'GitHub classic token', regex: /\bgh[pousr]_[A-Za-z0-9]{20,}\b/ },
  { name: 'Slack token', regex: /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/ },
  { name: 'AWS access key', regex: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: 'OpenAI-style secret', regex: /\bsk-(live|proj)?-?[A-Za-z0-9]{20,}\b/ },
  { name: 'Google API key', regex: /\bAIza[0-9A-Za-z\-_]{20,}\b/ },
  { name: 'private key block', regex: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { name: 'npm token', regex: /\bnpm_[A-Za-z0-9]{20,}\b/ },
  { name: 'local workspace path', regex: /\/workspace\/|\/mnt\/data\// },
  { name: 'Notion file block', regex: /notion-file-block[:]|libfile[_]/i },
];

function read(filePath) {
  return fs.readFileSync(filePath);
}

function inspect(dir, root = ROOT) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      inspect(file, root);
      continue;
    }
    if (/\.(png|jpg|jpeg|ttf|woff2?)$/i.test(entry.name)) continue;
    const text = fs.readFileSync(file, 'utf8');
    for (const pattern of PRIVATE_PATTERNS) {
      assert.doesNotMatch(text, pattern.regex, `${path.relative(root, file)} matched ${pattern.name}`);
    }
  }
}

function verifyPages() {
  for (let i = 1; i <= 9; i += 1) {
    const file = fromRoot('edition', `Studio-0${i}.png`);
    const img = read(file);
    assert.equal(img.toString('ascii', 1, 4), 'PNG', `${file} is not a PNG`);
    assert.equal(img.readUInt32BE(16), 1600, `${file} width`);
    assert.equal(img.readUInt32BE(20), 2000, `${file} height`);
  }
}

function verifyGeneratedText() {
  assert.equal(fs.readFileSync(fromRoot('prompts', 'briefs.txt'), 'utf8'), content.briefsText());
  assert.equal(fs.readFileSync(fromRoot('prompts', 'field-guide.txt'), 'utf8'), content.fieldGuideText());
  assert.equal(fs.readFileSync(fromRoot('prompts', 'heidelberg.txt'), 'utf8'), content.heidelbergText());
}

function verifyHtml() {
  for (const file of ['index.html', 'Heidelberg-Links.html']) {
    const html = fs.readFileSync(fromRoot(file), 'utf8');
    assert.match(html, /<html lang="en">/);
    assert.match(html, /<main[\s>]/);
    assert.match(html, /Cormorant Garamond|site\.css/);
  }
  const gallery = fs.readFileSync(fromRoot('index.html'), 'utf8');
  for (const page of content.pages) {
    assert.match(gallery, new RegExp(`alt="${page.alt.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`));
  }
}

function verifyAssetsAndFonts() {
  assert.deepEqual(fs.readdirSync(fromRoot('assets')).sort(), [
    'amalfi-coast-v2.jpg',
    'granada-courtyard.jpg',
    'lisbon-sunshine.jpg',
    'rhine-express.jpg',
  ]);
  assertFontsPresent();
  for (const font of FONT_FILES) {
    assert.ok(fs.existsSync(fromRoot('fonts', font.file)), font.file);
  }
}

function verifyReadme() {
  const readme = fs.readFileSync(fromRoot('README.md'), 'utf8');
  assert.match(readme, /public editorial case study/i);
  assert.match(readme, /prompts\/field-guide\.txt/);
  assert.match(readme, /skills\/bre-editorial-studio\/SKILL\.md/);
  for (let i = 1; i <= 9; i += 1) {
    assert.match(readme, new RegExp(`edition/Studio-0${i}\\.png`));
  }
  const alts = [...readme.matchAll(/alt="([^"]+)"/g)];
  assert.ok(alts.length >= 9, 'README images need alt text');
}

function main() {
  verifyPages();
  verifyAssetsAndFonts();
  verifyGeneratedText();
  verifyHtml();
  verifyReadme();
  inspect(ROOT);
  console.log('Pages, fonts, generated prompts, HTML and public-link checks passed.');
}

if (require.main === module) {
  try {
    main();
  } catch (error) {
    console.error(error.message || error);
    process.exitCode = 1;
  }
}

module.exports = { PRIVATE_PATTERNS, inspect, main };
