'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { CostCalculator } = require('../src/calculator.js');

const calc = new CostCalculator();

test('тест 1 із ТЗ: 300 км, 7 л/100 км, 55 грн, 400 грн, 4 особи', () => {
  const r = calc.calculate({ distanceKm: 300, consumptionPer100: 7, fuelPrice: 55, extraCosts: 400, peopleCount: 4 });
  assert.deepEqual(r, { fuelLiters: 21, fuelCost: 1155, extraCosts: 400, totalCost: 1555, sharePerPerson: 388.75 });
});

test('тест 2 із ТЗ: без додаткових витрат, 3 особи', () => {
  const r = calc.calculate({ distanceKm: 450, consumptionPer100: 8.5, fuelPrice: 52, extraCosts: 0, peopleCount: 3 });
  assert.deepEqual(r, { fuelLiters: 38.25, fuelCost: 1989, extraCosts: 0, totalCost: 1989, sharePerPerson: 663 });
});

test('тест 6 із ТЗ: зміна кількості людей з 4 на 3', () => {
  const r = calc.calculate({ distanceKm: 300, consumptionPer100: 7, fuelPrice: 55, extraCosts: 400, peopleCount: 3 });
  assert.equal(r.sharePerPerson, 518.33);
});

test('округлення до 0,01 грн виконується лише в кінці', () => {
  assert.equal(calc.round2(1.005), 1.01);
  assert.equal(calc.round2(2.344), 2.34);
});
