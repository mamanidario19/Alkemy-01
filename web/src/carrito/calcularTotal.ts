/** Ítem del carrito: precio unitario, cantidad y descuento opcional (0 a 1). */
export interface ItemCarrito {
  precio: number;
  cantidad: number;
  descuento?: number;
}

/**
 * Calcula el total del carrito aplicando el descuento de cada ítem.
 * @param items - Ítems con precio, cantidad y descuento opcional entre 0 y 1.
 * @returns Total a pagar, redondeado a 2 decimales.
 * @throws {Error} Si alguna cantidad es negativa.
 */
export function calcularTotal(items: readonly ItemCarrito[]): number {
  let total = 0;

  for (const item of items) {
    if (item.cantidad < 0) {
      throw new Error('Cantidad inválida');
    }

    const descuento = item.descuento ?? 0;
    total += item.precio * item.cantidad * (1 - descuento);
  }

  return Math.round(total * 100) / 100;
}
