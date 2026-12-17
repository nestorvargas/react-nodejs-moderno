'use client';
import { useCarrito } from '@/stores/carrito';
import type { Producto } from '@/types';

type Props = { producto: Producto };

// Botón "Agregar" de cada tarjeta.
// Client Component ('use client'): responde a un clic y usa el
// carrito, que vive en el navegador.
//
// Zustand vs. Context (clase 4):
//   Antes: const { dispatch } = useCarrito();  (del Context)
//          dispatch({ tipo: 'agregar', producto })
//   Ahora: const agregar = useCarrito((s) => s.agregar);
//          agregar(producto)
export function BotonAgregar({ producto }: Props) {
  // Selector: (s) => s.agregar toma del store SOLO la acción.
  // Las acciones nunca cambian, así que este botón no se vuelve
  // a pintar cuando se agregan o quitan productos del carrito.
  const agregar = useCarrito((s) => s.agregar);

  return (
    <button
      type="button"
      className="mt-auto"
      disabled={producto.stock === 0}
      onClick={() => agregar(producto)}
    >
      Agregar
    </button>
  );
}
