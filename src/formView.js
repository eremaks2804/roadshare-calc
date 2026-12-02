(function (root) {
  'use strict';

  const FIELDS = ['distanceKm', 'consumptionPer100', 'fuelPrice', 'extraCosts', 'peopleCount'];
  const uah = new Intl.NumberFormat('uk-UA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  /** Перетворює текст поля в число: порожньо -> null, не число -> NaN. */
  function parseNumber(text) {
    const t = String(text).trim().replace(/\s/g, '').replace(',', '.'); // кома або крапка
    if (t === '') return null;
    return /^\d+(\.\d+)?$/.test(t) ? Number(t) : NaN;
  }

  /** Шар представлення: читає поля форми та показує результат і помилки. */
  class FormView {
    constructor(doc) {
      this.doc = doc;
      this.form = doc.getElementById('trip-form');
      this.resultBox = doc.getElementById('result');
    }

    readInput() {
      const input = {};
      for (const f of FIELDS) input[f] = parseNumber(this.doc.getElementById(f).value);
      if (input.extraCosts === null) input.extraCosts = 0; // необов’язкове поле
      return input;
    }

    clearErrors() {
      for (const f of FIELDS) this.doc.getElementById(f).classList.remove('invalid');
      this.doc.querySelectorAll('[data-error-for]').forEach((el) => { el.textContent = ''; });
    }

    showErrors(errors) {
      this.clearErrors();
      this.resultBox.hidden = true;
      for (const e of errors) {
        this.doc.getElementById(e.field).classList.add('invalid');
        this.doc.querySelector(`[data-error-for="${e.field}"]`).textContent = e.message;
      }
    }

    showResult(r) {
      this.clearErrors();
      this.doc.getElementById('r-liters').textContent = `${uah.format(r.fuelLiters)} л`;
      this.doc.getElementById('r-fuel').textContent = `${uah.format(r.fuelCost)} грн`;
      this.doc.getElementById('r-extra').textContent = `${uah.format(r.extraCosts)} грн`;
      this.doc.getElementById('r-total').textContent = `${uah.format(r.totalCost)} грн`;
      this.doc.getElementById('r-share').textContent = `${uah.format(r.sharePerPerson)} грн`;
      this.resultBox.hidden = false;
    }
  }

  const api = { FormView, parseNumber };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.FormView = FormView; root.parseNumber = parseNumber; }
})(typeof window !== 'undefined' ? window : globalThis);
