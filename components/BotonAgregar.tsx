'use client';
import { Button } from '@/components/ui/button';
import { cantidadDe } from '@/packages/utils';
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
  // Las acciones nunca cambian: este selector nunca repinta.
  const agregar = useCarrito((s) => s.agregar);
  // Clase 7: cuántas unidades de ESTE producto hay en el carrito.
  // El selector devuelve un número: el botón solo se repinta si
  // cambia la cantidad de este producto, no la de los demás.
  const enCarrito = useCarrito((s) => cantidadDe(s.lineas, producto.id));
  // Sin stock, o con todo el stock ya en el carrito: no se puede
  // agregar más (el store también lo impide, esto es lo visible)
  const agotado = enCarrito >= producto.stock;

  return (
    // boton con clases de tailwind y variantes de shadcn/ui
    // Sin stock desde el principio: disabled. Con todo el stock ya
    // en el carrito: aria-disabled, porque un botón que pasa a
    // disabled mientras tiene el foco lo pierde (queda en <body>).
    // El clic de más no hace nada: el store tiene el tope.
    <Button
      disabled={producto.stock === 0}
      aria-disabled={agotado}
      className="aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
      onClick={() => agregar(producto)}
    >
      {/* Doce botones «Agregar» iguales no dicen cuál producto:
          el lector de pantalla también lee el texto oculto.
          Clase 7: si ya está todo el stock en el carrito, el texto
          visible dice por qué el botón está desactivado. */}
      {agotado && producto.stock > 0 ? (
        <>
          Sin más stock
          <span className="sr-only"> de {producto.title}</span>
        </>
      ) : (
        <>
          Agregar
          <span className="sr-only">
            {' '}
            {producto.title} al carrito
          </span>
        </>
      )}
    </Button>
  );
}
