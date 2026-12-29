'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { createStudio, OverflowError } = require('../src/canvas.cjs');

describe('text overflow', () => {
  it('fails instead of condensing a line that does not fit', () => {
    const page = createStudio(1);
    page.begin();
    assert.throws(
      () => page.text('This line is deliberately far too long for a narrow measure.', 48, 120, {
        size: 22,
        maxWidth: 80,
      }),
      (error) => error instanceof OverflowError && /Text overflow on page 01/.test(error.message)
    );
  });
});
