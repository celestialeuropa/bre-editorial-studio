'use strict';

const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

function fromRoot(...parts) {
  return path.join(ROOT, ...parts);
}

module.exports = { ROOT, fromRoot };
