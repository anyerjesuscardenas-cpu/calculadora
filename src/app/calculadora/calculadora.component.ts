import { Component, inject } from '@angular/core';
import { CalculadoraService, Operator } from './calculadora.service';

@Component({
  selector: 'app-calculadora',
  standalone: true,
  templateUrl: './calculadora.component.html',
  styleUrl: './calculadora.component.css',
})
export class CalculadoraComponent {
  private readonly calculadora = inject(CalculadoraService);
  private accumulator: number | null = null;
  private pendingOperator: Operator | null = null;
  private replaceDisplay = false;

  protected display = '0';
  protected errorMessage = '';
  protected expression = '';

  protected enterDigit(digit: string): void {
    this.errorMessage = '';
    this.display = this.replaceDisplay || this.display === '0'
      ? digit
      : `${this.display}${digit}`;
    this.replaceDisplay = false;
  }

  protected enterDecimal(): void {
    this.errorMessage = '';
    if (this.replaceDisplay) {
      this.display = '0.';
      this.replaceDisplay = false;
    } else if (!this.display.includes('.')) {
      this.display += '.';
    }
  }

  protected chooseOperator(operator: Operator): void {
    if (this.accumulator !== null && this.pendingOperator !== null && !this.replaceDisplay) {
      this.calculateResult();
      if (this.errorMessage) {
        return;
      }
    }

    this.errorMessage = '';
    this.accumulator = Number(this.display);
    this.pendingOperator = operator;
    this.expression = `${this.display} ${this.operatorSymbol(operator)}`;
    this.replaceDisplay = true;
  }

  protected calculateResult(): void {
    if (this.accumulator === null || this.pendingOperator === null) {
      return;
    }

    const secondOperand = Number(this.display);
    try {
      const result = this.calculadora.calculate(
        this.accumulator,
        secondOperand,
        this.pendingOperator,
      );
      this.display = String(result);
      this.expression = `${this.accumulator} ${this.operatorSymbol(this.pendingOperator)} ${secondOperand} =`;
      this.errorMessage = '';
    } catch (error) {
      if (!(error instanceof RangeError)) {
        throw error;
      }
      this.errorMessage = error.message;
    }

    this.accumulator = null;
    this.pendingOperator = null;
    this.replaceDisplay = true;
  }

  protected clear(): void {
    this.display = '0';
    this.expression = '';
    this.errorMessage = '';
    this.accumulator = null;
    this.pendingOperator = null;
    this.replaceDisplay = false;
  }

  private operatorSymbol(operator: Operator): string {
    switch (operator) {
      case '+':
        return '+';
      case '-':
        return '−';
      case '*':
        return '×';
      case '/':
        return '÷';
    }
  }
}
