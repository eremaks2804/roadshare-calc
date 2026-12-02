(function (root) {
  'use strict';

  /** Допустимі діапазони з таблиці 6 технічного завдання. */
  const RULES = {
    distanceKm: { min: 0, max: 10000, minExclusive: true, label: 'Відстань' },
    consumptionPer100: { min: 1, max: 50, label: 'Витрата пального' },
    fuelPrice: { min: 0, max: 500, minExclusive: true, label: 'Ціна пального' },
    extraCosts: { min: 0, max: 1000000, label: 'Додаткові витрати' },
  };

  /** Помилка введення: назва поля та повідомлення українською. */
  class ValidationError {
    constructor(field, message) {
      this.field = field;
      this.message = message;
    }
  }

  class Validator {
    /**
     * @param {object} input значення полів; null — поле порожнє, NaN — не число
     * @returns {ValidationError[]} порожній масив, якщо дані коректні
     */
    validate(input) {
      const errors = [];
      for (const [field, rule] of Object.entries(RULES)) {
        const v = input[field];
        if (v === null || v === undefined) errors.push(new ValidationError(field, 'Заповніть це поле'));
        else if (Number.isNaN(v)) errors.push(new ValidationError(field, 'Введіть число'));
        else if (rule.minExclusive ? v <= rule.min : v < rule.min) {
          errors.push(new ValidationError(field, rule.minExclusive
            ? `Введіть число більше ${rule.min}` : `Значення не може бути менше ${rule.min}`));
        } else if (v > rule.max) {
          errors.push(new ValidationError(field, `Значення не може перевищувати ${rule.max.toLocaleString('uk-UA')}`));
        }
      }
      const n = input.peopleCount;
      if (n === null || n === undefined) errors.push(new ValidationError('peopleCount', 'Заповніть це поле'));
      else if (Number.isNaN(n) || !Number.isInteger(n) || n < 2 || n > 9) {
        errors.push(new ValidationError('peopleCount', 'Кількість людей — ціле число від 2 до 9'));
      }
      return errors;
    }
  }

  const api = { Validator, ValidationError };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.Validator = Validator; root.ValidationError = ValidationError; }
})(typeof window !== 'undefined' ? window : globalThis);
