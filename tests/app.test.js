'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { AppController } = require('../src/app.js');
const { CostCalculator } = require('../src/calculator.js');
const { Validator } = require('../src/validator.js');

function fakeView(input) {
  return {
    form: { addEventListener() {} }, input, shown: null, errors: null,
    readInput() { return this.input; },
    showResult(r) { this.shown = r; },
    showErrors(e) { this.errors = e; },
  };
}

test('коректні дані -> показується результат', () => {
  const view = fakeView({ distanceKm: 300, consumptionPer100: 7, fuelPrice: 55, extraCosts: 400, peopleCount: 4 });
  new AppController(view, new Validator(), new CostCalculator()).onSubmit();
  assert.equal(view.shown.sharePerPerson, 388.75);
  assert.equal(view.errors, null);
});

test('некоректні дані -> помилки, результату немає', () => {
  const view = fakeView({ distanceKm: null, consumptionPer100: 7, fuelPrice: 55, extraCosts: 0, peopleCount: 4 });
  new AppController(view, new Validator(), new CostCalculator()).onSubmit();
  assert.equal(view.shown, null);
  assert.equal(view.errors[0].field, 'distanceKm');
});

test('перерахунок при зміні поля після першого розрахунку', () => {
  const view = fakeView({ distanceKm: 300, consumptionPer100: 7, fuelPrice: 55, extraCosts: 400, peopleCount: 4 });
  const app = new AppController(view, new Validator(), new CostCalculator());
  app.onSubmit();
  view.input = { ...view.input, peopleCount: 3 };
  app.onInputChange();
  assert.equal(view.shown.sharePerPerson, 518.33);
});

test('після помилки виправлення поля знову запускає перерахунок', () => {
  const view = fakeView({ distanceKm: 300, consumptionPer100: 7, fuelPrice: 55, extraCosts: 400, peopleCount: 4 });
  const app = new AppController(view, new Validator(), new CostCalculator());
  app.onSubmit();
  view.input = { ...view.input, peopleCount: 43 };
  app.onInputChange();
  assert.equal(view.errors[0].field, 'peopleCount');
  view.input = { ...view.input, peopleCount: 3 };
  app.onInputChange();
  assert.equal(view.shown.sharePerPerson, 518.33);
});
