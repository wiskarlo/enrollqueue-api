const { test } = require('node:test');
const assert = require('node:assert');
const { findSubject, reserveSlot } = require('../api');

test('findSubject returns the subject when the code exists', () => {
  const subject = findSubject('ITS120P');
  assert.strictEqual(subject.title, 'Application Development');
});

test('findSubject returns null when the code does not exist', () => {
  const subject = findSubject('XYZ999');
  assert.strictEqual(subject, null);
});
