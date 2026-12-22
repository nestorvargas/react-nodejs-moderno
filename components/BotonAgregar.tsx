'use client';
import { Button } from '@/components/ui/button';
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
    // boton con clases de tailwind y variantes de shadcn/ui, que se desactiva si no hay stock
    <Button
      disabled={producto.stock === 0}
      onClick={() => agregar(producto)}
    >
      Agregar
      {/* Doce botones «Agregar» iguales no dicen cuál producto:
          el lector de pantalla también lee este texto oculto */}
      <span className="sr-only">
        {' '}
        {producto.title} al carrito
      </span>
    </Button>
  );
}
