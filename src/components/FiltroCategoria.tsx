import { use } from 'react';
import { promesaProductos } from '../api/productos';
import { TODAS, categoriasDe } from '../packages/utils/index.ts';

type FiltroCategoriaProps = {
  /** Categoría elegida (estado del padre). */
  valor: string;
  /** Se llama con la nueva categoría cuando el usuario cambia el select. */
  onCambiar: (categoria: string) => void;
};

/**
 * Select controlado para filtrar por categoría.
 *
 * Las opciones salen de los productos de la API, así que también usa `use()`
 * y debe ir dentro de un `<Suspense>`.
 */
export function FiltroCategoria({ valor, onCambiar }: FiltroCategoriaProps) {
  const { products } = use(promesaProductos);

  return (
    <select value={valor} onChange={(e) => onCambiar(e.target.value)} aria-label="Categoría">
      <option value={TODAS}>Todas las categorías</option>
      {categoriasDe(products).map((c) => (
        <option key={c} value={c}>
          {c}
        </option>
      ))}
    </select>
  );
}
