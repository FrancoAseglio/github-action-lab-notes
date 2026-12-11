const test = require('node:test');
const assert = require('node:assert/strict');

test('addition works correctly', () => {
  assert.equal(2 + 3, 5);
});

test('string operations work correctly', () => {
  assert.equal('github'.toUpperCase(), 'GITHUB');
});
