// Clase 4 · Next.js y arquitectura híbrida: nuevo en esta clase.
/**
 * Página /productos: el catálogo.
 *
 * Server Component. El título sale al instante y la lista llega
 * cuando dummyjson responde (streaming).
 */
import { Suspense } from 'react';
import { ListaProductos } from '@/components/ListaProductos';

/** Título de la pestaña para /productos. */
export const metadata = { title: 'Productos · Mi tienda' };

/**
 * Catálogo de productos.
 *
 * Por qué Suspense: ListaProductos espera los datos de la API.
 * Sin Suspense, toda la página esperaría. Con Suspense, Next.js
 * envía de una vez lo de afuera (el título) junto con el
 * fallback; cuando la lista termina, la envía por la misma
 * respuesta y reemplaza el fallback. Eso es streaming.
 */
export default function PaginaProductos() {
  return (
    <>
      <h2>Productos</h2> {/* llega al instante */}
      <Suspense fallback={<p>Cargando productos…</p>}>
        <ListaProductos /> {/* llega cuando termina */}
      </Suspense>
    </>
  );
}
