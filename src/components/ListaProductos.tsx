import { use } from 'react';
import { promesaProductos } from '../api/productos';
import { filtrarProductos } from '../packages/utils/index.ts';
import { TarjetaProducto } from './TarjetaProducto';

type ListaProductosProps = {
  /** Texto del buscador. */
  busqueda: string;
  /** Categoría elegida en el select, o `TODAS`. */
  categoria: string;
};

/**
 * Lista de productos reales de la API, filtrada por búsqueda y categoría.
 *
 * Lee la promesa con `use()`: mientras llega, el `<Suspense>` del padre
 * muestra el mensaje de carga.
 */
export function ListaProductos({ busqueda, categoria }: ListaProductosProps) {
  const { products } = use(promesaProductos);
  const filtrados = filtrarProductos(products, busqueda, categoria);

  if (filtrados.length === 0) return <p>No hay productos</p>;

  return (
    <>
      <p>{filtrados.length} productos</p>
      <section className="grilla">
        {filtrados.map((p) => (
          <TarjetaProducto key={p.id} producto={p} />
        ))}
      </section>
    </>
  );
}
