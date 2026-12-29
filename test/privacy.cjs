'use strict';

const { describe, it, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { ROOT } = require('../src/paths.cjs');

const planted = path.join(ROOT, 'tmp-privacy-plant.txt');

function runVerify() {
  return spawnSync(process.execPath, ['verify.cjs'], {
    cwd: ROOT,
    encoding: 'utf8',
    env: { ...process.env, DISABLE_SYSTEM_FONTS_LOAD: '1' },
  });
}

describe('privacy checks', () => {
  after(() => {
    fs.rmSync(planted, { force: true });
  });

  const samples = [
    ['email address', `Reach me at editor@${['example', 'corp'].join('')}.com`],
    ['Google Drive', `https://drive.${['google'].join('')}.com/file/d/abc123/view`],
    ['Google Docs', `https://docs.${['google'].join('')}.com/document/d/abc123/edit`],
    ['private Notion', `https://www.notion.${['so'].join('')}/studio/Private-Page-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa`],
    ['GitHub token', `${['github', 'pat'].join('_')}_abcdefghijklmnopqrstuvwxyz1234`],
  ];

  for (const [name, value] of samples) {
    it(`fails when ${name === 'email address' ? 'an' : 'a'} ${name} is planted`, () => {
      fs.writeFileSync(planted, `${value}\n`);
      const result = runVerify();
      fs.rmSync(planted, { force: true });
      assert.notEqual(result.status, 0, result.stdout + result.stderr);
      assert.match(result.stderr + result.stdout, /matched|AssertionError|tmp-privacy-plant/);
    });
  }
});
