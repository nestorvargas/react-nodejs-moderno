'use client';
import { useMemo } from 'react';
import { useCarrito } from '@/context/carrito';

export function ResumenCarrito() {
  const { items, dispatch } = useCarrito();
  // useMemo: solo vuelve a sumar cuando cambia el carrito
  const total = useMemo(
    () => items.reduce((suma, p) => suma + p.price, 0),
    [items],
  );

  if (items.length === 0) return <p>Tu carrito está vacío.</p>;
  return (
    <aside className="flex flex-col items-start gap-2">
      <p>
        Carrito: {items.length} · Total: ${total.toFixed(2)}
      </p>
      <ul className="list-disc space-y-1 pl-6">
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
      <button
        type="button"
        onClick={() => dispatch({ tipo: 'vaciar' })}
      >
        Vaciar carrito
      </button>
    </aside>
  );
}
