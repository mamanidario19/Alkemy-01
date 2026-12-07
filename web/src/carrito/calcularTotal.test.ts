import { describe, expect, it } from 'vitest';
import { calcularTotal, type ItemCarrito } from './calcularTotal.js';

describe('calcularTotal', () => {
  it('devuelve 0 cuando el carrito está vacío', () => {
    const items: ItemCarrito[] = [];

    expect(calcularTotal(items)).toBe(0);
  });

  it('calcula el total aplicando el descuento de un producto y redondea a 2 decimales', () => {
    const items: ItemCarrito[] = [
      { precio: 100.5, cantidad: 2, descuento: 0.15 },
    ];

    expect(calcularTotal(items)).toBe(170.85);
  });

  it('lanza Error con mensaje "Cantidad inválida" si alguna cantidad es negativa', () => {
    const items: ItemCarrito[] = [
      { precio: 45000, cantidad: -1 },
    ];

    expect(() => calcularTotal(items)).toThrow('Cantidad inválida');
  });
});
