import type { Producto } from '../types';

// Todo lo que se puede hacer con el carrito
export type Accion =
  | { tipo: 'agregar'; producto: Producto }
  | { tipo: 'quitar'; indice: number } // posición en la lista
  | { tipo: 'vaciar' };

// Recibe el carrito y una acción, y devuelve un carrito NUEVO
export function carritoReducer(
  items: Producto[],
  accion: Accion,
): Producto[] {
  switch (accion.tipo) {
    case 'agregar':
      return [...items, accion.producto];
    case 'quitar':
      return items.filter((_, i) => i !== accion.indice);
    case 'vaciar':
      return [];
  }
}
