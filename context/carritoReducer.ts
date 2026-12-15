// Clase 3 · React a profundidad (reducer del carrito).
// Clase 4: se copió sin cambios.
/**
 * Reducer del carrito: las reglas para cambiarlo.
 *
 * Es una función pura (sin estado ni efectos): corre donde la
 * llamen; aquí, en el navegador, desde CarritoProvider.
 */
import type { Producto } from '../types';

// Todo lo que se puede hacer con el carrito
/**
 * Las acciones posibles del carrito.
 *
 * Por qué una unión con `tipo`: TypeScript sabe qué datos trae
 * cada acción (agregar trae producto, quitar trae indice) y te
 * avisa si falta alguno o si escribes mal el tipo.
 */
export type Accion =
  | { tipo: 'agregar'; producto: Producto }
  | { tipo: 'quitar'; indice: number } // posición en la lista
  | { tipo: 'vaciar' };

// Recibe el carrito y una acción, y devuelve un carrito NUEVO
/**
 * Calcula el carrito nuevo a partir del actual y una acción.
 *
 * Por qué devolver un arreglo NUEVO y no cambiar el actual (push,
 * splice): React compara referencias; si el arreglo es el mismo,
 * cree que nada cambió y no vuelve a pintar.
 *
 * @param items - El carrito actual.
 * @param accion - Qué pasó.
 * @returns El carrito nuevo.
 */
export function carritoReducer(
  items: Producto[],
  accion: Accion,
): Producto[] {
  switch (accion.tipo) {
    case 'agregar':
      return [...items, accion.producto];
    // filter por índice: quita solo esa posición, aunque el mismo
    // producto esté dos veces.
    case 'quitar':
      return items.filter((_, i) => i !== accion.indice);
    case 'vaciar':
      return [];
  }
}
