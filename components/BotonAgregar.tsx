'use client'
// Clase 4 · Next.js y arquitectura híbrida: nuevo en esta clase.

/**
 * Botón «Agregar» de cada producto.
 *
 * Client Component: tiene onClick y usa useCarrito (un hook).
 * Es la única parte de la tarjeta que corre en el navegador.
 */

import { useCarrito } from '@/context/carrito';
import type { Producto } from '@/types';

/** Props de BotonAgregar. */
type Props = {
  producto: Producto;
};

//Client Component: el clic y el carrito viven en el navegador

/**
 * @param props.producto - El producto que se agrega al carrito.
 *   Llega como dato desde la tarjeta, que es un Server Component.
 */
export function BotonAgregar({ producto }: Props) {
  const { dispatch } = useCarrito();
  // Sin stock no se puede agregar: el botón queda deshabilitado.
  const agotado = producto.stock === 0;

  // Al hacer clic se envía la acción 'agregar' al reducer del
  // carrito; el menú y el resumen se actualizan solos.
  return (
    <button
      type="button"
      disabled={agotado}
      onClick={() =>
        dispatch({ tipo: 'agregar', producto })
      }
    >
      Agregar
    </button>
  );
}
