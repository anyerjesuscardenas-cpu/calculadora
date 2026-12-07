import { Injectable } from '@angular/core';

export type Operator = '+' | '-' | '*' | '/';

@Injectable({
  providedIn: 'root',
})
export class CalculadoraService {
  calculate(firstOperand: number, secondOperand: number, operator: Operator): number {
    if (!Number.isFinite(firstOperand) || !Number.isFinite(secondOperand)) {
      throw new RangeError('Los valores deben ser números finitos.');
    }

    if (operator === '/' && secondOperand === 0) {
      throw new RangeError('No se puede dividir entre cero.');
    }

    let result: number;
    switch (operator) {
      case '+':
        result = firstOperand + secondOperand;
        break;
      case '-':
        result = firstOperand - secondOperand;
        break;
      case '*':
        result = firstOperand * secondOperand;
        break;
      case '/':
        result = firstOperand / secondOperand;
        break;
    }

    if (!Number.isFinite(result)) {
      throw new RangeError('El resultado está fuera del rango permitido.');
    }

    return Number(result.toPrecision(12));
  }
}
