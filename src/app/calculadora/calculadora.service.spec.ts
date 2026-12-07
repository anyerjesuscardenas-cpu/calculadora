import { CalculadoraService } from './calculadora.service';

describe('CalculadoraService', () => {
  const service = new CalculadoraService();

  it.each([
    [7, 3, '+', 10],
    [7, 3, '-', 4],
    [7, 3, '*', 21],
    [7, 2, '/', 3.5],
    [0.1, 0.2, '+', 0.3],
  ] as const)('calculates %s %s %s', (first, second, operator, expected) => {
    expect(service.calculate(first, second, operator)).toBe(expected);
  });

  it('rejects division by zero', () => {
    expect(() => service.calculate(8, 0, '/')).toThrow('No se puede dividir entre cero.');
  });
});
