import { TestBed } from '@angular/core/testing';
import { CalculadoraComponent } from './calculadora.component';

describe('CalculadoraComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalculadoraComponent],
    }).compileComponents();
  });

  it('calculates chained operations from left to right', () => {
    const fixture = TestBed.createComponent(CalculadoraComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const clickKey = (label: string): void => {
      const button = Array.from(element.querySelectorAll('button'))
        .find((candidate) => candidate.textContent?.trim() === label);
      if (!button) {
        throw new Error(`No se encontró la tecla ${label}.`);
      }
      button.click();
      fixture.detectChanges();
    };

    clickKey('2');
    clickKey('+');
    clickKey('3');
    clickKey('+');
    clickKey('4');
    clickKey('=');

    expect(element.querySelector('.display__value')?.textContent?.trim()).toBe('9');
  });

  it('shows an error when dividing by zero', () => {
    const fixture = TestBed.createComponent(CalculadoraComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const clickKey = (label: string): void => {
      const button = Array.from(element.querySelectorAll('button'))
        .find((candidate) =>
          candidate.getAttribute('aria-label') === label ||
          candidate.textContent?.trim() === label,
        );
      if (!button) {
        throw new Error(`No se encontró la tecla ${label}.`);
      }
      button.click();
      fixture.detectChanges();
    };

    clickKey('8');
    clickKey('Dividir');
    clickKey('0');
    clickKey('Resultado');

    expect(element.querySelector('[role="alert"]')?.textContent?.trim())
      .toBe('No se puede dividir entre cero.');
  });
});
