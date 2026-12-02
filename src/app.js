(function (root) {
  'use strict';

  /** Контролер: координує FormView, Validator і CostCalculator (без формул і DOM-логіки). */
  class AppController {
    constructor(view, validator, calculator) {
      this.view = view;
      this.validator = validator;
      this.calculator = calculator;
      this.hasResult = false;
    }

    init() {
      this.view.form.addEventListener('submit', (e) => { e.preventDefault(); this.onSubmit(); });
      this.view.form.addEventListener('input', () => this.onInputChange());
    }

    /** Натискання «Розрахувати»: перевірка, розрахунок, показ результату. */
    onSubmit() {
      const input = this.view.readInput();
      const errors = this.validator.validate(input);
      if (errors.length > 0) {
        this.hasResult = false;
        this.view.showErrors(errors);
        return;
      }
      this.view.showResult(this.calculator.calculate(input));
      this.hasResult = true;
    }

    /** Зміна поля після першого розрахунку: оновлення без перезавантаження (RSF_08). */
    onInputChange() {
      if (this.hasResult) this.onSubmit();
    }
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { AppController };
  else {
    root.AppController = AppController;
    document.addEventListener('DOMContentLoaded', () => {
      new AppController(new FormView(document), new Validator(), new CostCalculator()).init();
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);
