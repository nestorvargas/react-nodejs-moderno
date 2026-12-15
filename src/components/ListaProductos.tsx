import { useCallback } from 'react';
import { useCarrito } from '../context/carrito';
import type { Producto } from '../types';
import { TarjetaProducto } from './TarjetaProducto';

type Props = { productos: Producto[] };

export function ListaProductos({ productos }: Props) {
  const { dispatch } = useCarrito();
  // useCallback: la MISMA función en cada render (memo)
  const agregar = useCallback(
    (producto: Producto) =>
      dispatch({ tipo: 'agregar', producto }),
    [dispatch],
  );

  if (productos.length === 0) return <p>No hay productos</p>;
  return (
    <section className="grilla">
      {productos.map((p) => (
        <TarjetaProducto
          key={p.id}
          producto={p}
          onAgregar={agregar}
        />
      ))}
    </section>
  );
}
