import { Suspense, useState } from 'react';
import { Encabezado } from './components/Encabezado';
import { FiltroCategoria } from './components/FiltroCategoria';
import { ListaProductos } from './components/ListaProductos';
import { TODAS } from './packages/utils/index.ts';

/**
 * Componente principal de la tienda.
 *
 * Guarda el estado de los filtros (búsqueda y categoría) y se lo pasa por props
 * a la lista. Los productos llegan de la API, por eso la parte que los usa va
 * dentro de `<Suspense>`.
 */
export default function App() {
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState(TODAS);

  return (
    <main>
      <Encabezado nombre="Mi tienda" />
      <Suspense fallback={<p>Cargando productos…</p>}>
        <div className="filtros">
          <input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar producto"
            aria-label="Buscar producto"
          />
          <FiltroCategoria valor={categoria} onCambiar={setCategoria} />
        </div>
        <ListaProductos busqueda={busqueda} categoria={categoria} />
      </Suspense>
    </main>
  );
}
