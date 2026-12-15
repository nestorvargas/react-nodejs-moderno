import { useState } from 'react';
import { Boletin } from './components/Boletin';
import { Encabezado } from './components/Encabezado';
import { Filtros } from './components/Filtros';
import { ListaDeseos } from './components/ListaDeseos';
import { ListaProductos } from './components/ListaProductos';
import { ResumenCarrito } from './components/ResumenCarrito';
import { useTema } from './context/tema';
import { useProductos } from './hooks/useProductos';
import {
  TODAS,
  categoriasDe,
  filtrarProductos,
} from './packages/utils/index.ts';

export default function App() {
  // hook propio: trae los productos de la API
  const { productos, cargando, error } = useProductos();
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState(TODAS);
  const { tema } = useTema();

  // datos derivados: se calculan al pintar, sin otro useState
  const visibles = filtrarProductos(
    productos,
    busqueda,
    categoria,
  );

  return (
    <div className={`pagina ${tema}`}>
      <main>
        <Encabezado nombre="Mi tienda" />
        {cargando && <p>Cargando productos…</p>}
        {error && <p role="alert">Error: {error}</p>}
        <Filtros
          busqueda={busqueda}
          onBuscar={setBusqueda}
          categoria={categoria}
          categorias={categoriasDe(productos)}
          onCategoria={setCategoria}
        />
        <ResumenCarrito />
        <ListaProductos productos={visibles} />
        <Boletin />
        <ListaDeseos />
      </main>
    </div>
  );
}
