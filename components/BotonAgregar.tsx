'use client';
import { useCarrito } from '@/context/carrito';
import type { Producto } from '@/types';

type Props = { producto: Producto };

// Client Component: el clic y el carrito viven en el navegador
export function BotonAgregar({ producto }: Props) {
  const { dispatch } = useCarrito();
  return (
    <button
      type="button"
      className="mt-auto"
      disabled={producto.stock === 0}
      onClick={() => dispatch({ tipo: 'agregar', producto })}
    >
      Agregar
    </button>
  );
}
