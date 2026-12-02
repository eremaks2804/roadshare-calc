'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { Validator } = require('../src/validator.js');

const v = new Validator();
const ok = { distanceKm: 300, consumptionPer100: 7, fuelPrice: 55, extraCosts: 0, peopleCount: 4 };

test('коректні дані не дають помилок', () => {
  assert.deepEqual(v.validate(ok), []);
});

test('тест 3 із ТЗ: порожнє поле відстані', () => {
  const e = v.validate({ ...ok, distanceKm: null });
  assert.equal(e.length, 1);
  assert.equal(e[0].field, 'distanceKm');
});

test('тест 4 із ТЗ: N = 1 та N = 10 недопустимі', () => {
  assert.equal(v.validate({ ...ok, peopleCount: 1 })[0].field, 'peopleCount');
  assert.equal(v.validate({ ...ok, peopleCount: 10 })[0].field, 'peopleCount');
});

test('тест 5 із ТЗ: від’ємна ціна пального', () => {
  assert.equal(v.validate({ ...ok, fuelPrice: -5 })[0].field, 'fuelPrice');
});

test('нечислове значення та дробова кількість людей', () => {
  assert.equal(v.validate({ ...ok, distanceKm: NaN })[0].message, 'Введіть число');
  assert.equal(v.validate({ ...ok, peopleCount: 2.5 })[0].field, 'peopleCount');
});

test('межі діапазонів: 10 000 км допустимо, 10 000,1 — ні', () => {
  assert.deepEqual(v.validate({ ...ok, distanceKm: 10000 }), []);
  assert.equal(v.validate({ ...ok, distanceKm: 10000.1 }).length, 1);
});

test('BUG-001: відстань 0 км та ціна 0 грн недопустимі (виключна нижня межа)', () => {
  assert.equal(v.validate({ ...ok, distanceKm: 0 })[0].message, 'Введіть число більше 0');
  assert.equal(v.validate({ ...ok, fuelPrice: 0 })[0].field, 'fuelPrice');
  assert.deepEqual(v.validate({ ...ok, extraCosts: 0 }), []); // 0 грн додаткових витрат допустимо
});
