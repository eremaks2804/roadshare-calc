'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { parseNumber } = require('../src/formView.js');

test('parseNumber: порожній рядок -> null, текст -> NaN', () => {
  assert.equal(parseNumber('  '), null);
  assert.ok(Number.isNaN(parseNumber('abc')));
});

test('parseNumber: крапка як роздільник', () => {
  assert.equal(parseNumber('8.5'), 8.5);
});

test('parseNumber: кома як роздільник (RSF_01)', () => {
  assert.equal(parseNumber('8,5'), 8.5);
});
