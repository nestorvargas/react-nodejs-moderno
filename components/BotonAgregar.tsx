'use client'

import { useCarrito } from '@/context/carrito';
import type { Producto } from '@/types';

type Props = {
  producto: Producto;
};

//Client Component: el clic y el carrito viven en el navegador

export function BotonAgregar({ producto }: Props) {
  const { dispatch } = useCarrito();
  const agotado = producto.stock === 0;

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
