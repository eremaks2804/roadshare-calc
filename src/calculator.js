(function (root) {
  'use strict';

  /** Клас розрахунку: формули з розділу 4.4.4 технічного завдання. */
  class CostCalculator {
    /** Математичне округлення до 0,01 грн. */
    round2(value) {
      return Math.round((value + Number.EPSILON) * 100) / 100;
    }

    /**
     * @param {{distanceKm:number, consumptionPer100:number, fuelPrice:number,
     *          extraCosts:number, peopleCount:number}} input коректні вхідні дані
     * @returns {{fuelLiters:number, fuelCost:number, extraCosts:number,
     *            totalCost:number, sharePerPerson:number}}
     */
    calculate(input) {
      const liters = (input.distanceKm * input.consumptionPer100) / 100; // L = D·C/100
      const fuelCost = liters * input.fuelPrice;                          // F = L·P
      const totalCost = fuelCost + input.extraCosts;                      // T = F + E
      const share = totalCost / input.peopleCount;                        // S = T/N
      // Проміжні значення не округлюються, округлюється лише результат.
      return {
        fuelLiters: this.round2(liters),
        fuelCost: this.round2(fuelCost),
        extraCosts: this.round2(input.extraCosts),
        totalCost: this.round2(totalCost),
        sharePerPerson: this.round2(share),
      };
    }
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { CostCalculator };
  else root.CostCalculator = CostCalculator;
})(typeof window !== 'undefined' ? window : globalThis);
