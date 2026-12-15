'use client';
// Clase 3 · React a profundidad (useMemo y el carrito).
// Clase 4: se le agregó 'use client' para usarlo en Next.js.

/**
 * Resumen del carrito: lista, total, Quitar y Vaciar.
 *
 * Client Component: el carrito vive en el navegador (en el
 * contexto de CarritoProvider) y los botones tienen onClick.
 */

import { useMemo } from 'react';
import { useCarrito } from '../context/carrito';

/**
 * Muestra los productos del carrito y permite quitarlos.
 *
 * Lo usa app/carrito/page.tsx. No recibe props: lee el carrito
 * con useCarrito(), así no hay que pasarlo de componente en
 * componente.
 */
export function ResumenCarrito() {
  const { items, dispatch } = useCarrito();
  // useMemo: solo vuelve a sumar cuando cambia el carrito
  const total = useMemo(
    () => items.reduce((suma, p) => suma + p.price, 0),
    [items],
  );

  // Carrito vacío: un mensaje y nada más (return temprano).
  if (items.length === 0)
    return <p className="resumen">Tu carrito está vacío.</p>;
  return (
    <aside className="resumen">
      <p>
        Carrito: {items.length} · Total: ${total.toFixed(2)}
      </p>
      {/* key con id e índice: el mismo producto puede estar dos veces,
          así que el id solo no es único. Quitar usa el índice (la
          posición) por la misma razón. */}
      <ul>
        {items.map((p, i) => (
          <li key={`${p.id}-${i}`}>
            {p.title}{' '}
            <button
              type="button"
              onClick={() =>
                dispatch({ tipo: 'quitar', indice: i })
              }
            >
              Quitar
            </button>
          </li>
        ))}
      </ul>
      {/* dispatch envía la acción al reducer; el reducer devuelve el
          carrito nuevo y todo lo que usa useCarrito se actualiza. */}
      <button
        type="button"
        onClick={() => dispatch({ tipo: 'vaciar' })}
      >
        Vaciar carrito
      </button>
    </aside>
  );
}
