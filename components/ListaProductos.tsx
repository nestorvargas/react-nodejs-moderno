import { obtenerProductos } from '@/lib/productos';
import { TarjetaProducto } from './TarjetaProducto';

// Server Component async: pide los datos sin useEffect
export async function ListaProductos() {
  const productos = await obtenerProductos();
  if (productos.length === 0) return <p>No hay productos</p>;
  return (
    // 2 columnas; 3 desde sm (640 px); 4 desde lg (1024 px)
    <section
      className="grid grid-cols-2 gap-4 sm:grid-cols-3
        lg:grid-cols-4"
    >
      {productos.map((p) => (
        <TarjetaProducto key={p.id} producto={p} />
      ))}
    </section>
  );
}
