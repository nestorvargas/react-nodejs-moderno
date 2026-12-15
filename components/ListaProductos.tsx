// Clase 3 · React a profundidad (leía los datos con use()).
// Clase 4: pasa a Server Component async con lib/productos.ts.
/**
 * Lista de productos del catálogo.
 *
 * Server Component async: corre en el servidor, así que pide los
 * datos con await (sin useEffect ni useState) y el navegador
 * recibe el HTML ya armado: carga más rápido y los buscadores
 * ven los productos.
 */
import { obtenerProductos } from '@/lib/productos';
import { TarjetaProducto } from './TarjetaProducto';
import { Boletin } from './Boletin';

// Server Component async: pide los datos sin useEffect
/**
 * Pide los productos y pinta una tarjeta por cada uno, más el
 * boletín al final.
 *
 * Tiene que ir dentro de <Suspense> (en app/productos/page.tsx):
 * mientras espera la API, se ve el fallback «Cargando…».
 */
export async function ListaProductos() {
  const productos = await obtenerProductos();
  //if confirmacion si hay productos
  if (productos.length === 0) return <p>No hay productos</p>;
  // Un return solo puede devolver un elemento:
  // el fragmento <>…</> agrupa los dos sin agregar HTML
  return (
    <>
      <section className="grilla">
        {/* key={p.id}: React usa la key para saber qué tarjeta es cuál
            si la lista cambia. El id es único y no cambia; el índice
            de la posición sí podría cambiar. */}
        {productos.map((p) => (
          <TarjetaProducto key={p.id} producto={p} />
        ))}
      </section>
      <Boletin />
    </>
  );
}
