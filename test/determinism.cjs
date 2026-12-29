'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');
const { ROOT, fromRoot } = require('../src/paths.cjs');

function hashFile(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function snapshot() {
  const files = [
    ...Array.from({ length: 9 }, (_, i) => fromRoot('edition', `Studio-0${i + 1}.png`)),
    fromRoot('prompts', 'briefs.txt'),
    fromRoot('prompts', 'field-guide.txt'),
    fromRoot('prompts', 'heidelberg.txt'),
    fromRoot('Heidelberg-Links.html'),
    fromRoot('index.html'),
    fromRoot('site.css'),
  ];
  return Object.fromEntries(files.map((file) => [file, hashFile(file)]));
}

describe('deterministic build', () => {
  it('rebuilds byte-identical published files', () => {
    const before = snapshot();
    const result = spawnSync('npm', ['run', 'build'], {
      cwd: ROOT,
      encoding: 'utf8',
      env: { ...process.env, DISABLE_SYSTEM_FONTS_LOAD: '1' },
    });
    assert.equal(result.status, 0, result.stdout + result.stderr);
    assert.deepEqual(snapshot(), before);
  });
});
