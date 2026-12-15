import { obtenerProductos } from '@/lib/productos';
import { TarjetaProducto } from './TarjetaProducto';
import { Boletin } from './Boletin';

// Server Component async: pide los datos sin useEffect
export async function ListaProductos() {
  const productos = await obtenerProductos();
  //if confirmacion si hay productos
  if (productos.length === 0) return <p>No hay productos</p>;
  // Un return solo puede devolver un elemento:
  // el fragmento <>…</> agrupa los dos sin agregar HTML
  return (
    <>
      <section className="grilla">
        {productos.map((p) => (
          <TarjetaProducto key={p.id} producto={p} />
        ))}
      </section>
      <Boletin />
    </>
  );
}
