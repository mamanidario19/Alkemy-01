import { describe, expect, it } from 'vitest';
import { calcularTotal } from './calcularTotal.js';

describe('calcularTotal', () => {
  it('devuelve 0 cuando el carrito está vacío', () => {
    expect(calcularTotal([])).toBe(0);
  });

  it('aplica el descuento de un producto y redondea a 2 decimales', () => {
    const total = calcularTotal([{ precio: 9.99, cantidad: 3, descuento: 0.1 }]);

    expect(total).toBe(26.97);
  });

  it('lanza un error si alguna cantidad es negativa', () => {
    expect(() => calcularTotal([{ precio: 50, cantidad: -1 }])).toThrowError(
      'Cantidad inválida',
    );
  });
});
