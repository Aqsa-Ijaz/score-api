const test = require('node:test');
const assert = require('node:assert/strict');
const calculateScore = require('./index.js');

test('8 out of 10 gives 80 percent', () => {
  assert.equal(calculateScore(8, 10), 80);
});
test('rejects a score of 12 out of 10', () => {
  assert.throws(() => calculateScore(12, 10), RangeError);
});