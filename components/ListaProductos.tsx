import { obtenerProductos } from '@/lib/productos';
import { TarjetaProducto } from './TarjetaProducto';

// Server Component async: pide los datos sin useEffect
export async function ListaProductos() {
  const productos = await obtenerProductos();
  if (productos.length === 0) return <p>No hay productos</p>;
  return (
    // Mobile first: 1 columna en el celular; 2 desde sm (640 px),
    // 3 desde lg (1024 px) y 4 desde xl (1280 px)
    // ul y li: el lector dice «lista, 12 elementos»
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {/* Clase 7: las 4 primeras fotos (la primera fila) cargan
          sin esperar: una de ellas es el LCP de la página */}
      {productos.map((p, i) => (
        <li key={p.id}>
          <TarjetaProducto producto={p} arriba={i < 4} />
        </li>
      ))}
    </ul>
  );
}
