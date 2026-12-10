import { Encabezado } from "./components/Encabezado";

//import componente perfil de usuario
//import { Perfil } from './components/Perfil.tsx';

//import componente reloj usseEffect
//import { Reloj } from './components/Reloj.tsx';

//import componente productos
//import { Productos } from './components/Productos.tsx';

//import componente carrito simple

import { CarritoSimple } from "./components/CarritoSimple.tsx";

// para usar el tema
import { useTema } from "./context/useTema.ts";

/**
 * Componente principal de la tienda.
 *
 * Guarda el estado de los filtros (búsqueda y categoría) y se lo pasa por props
 * a la lista. Los productos llegan de la API, por eso la parte que los usa va
 * dentro de `<Suspense>`.
 */
export default function App() {
  //const [busqueda, setBusqueda] = useState('');
  //const [categoria, setCategoria] = useState(TODAS);

  // renderizar perfil de usuario

  // para pintar el fondo de la app segun el tema
  const { tema } = useTema();

  return (
    <div className={`app ${tema}`}>
      <main>
        <Encabezado titulo="Mi tienda" />
        <CarritoSimple />
      </main>
    </div>
  );
}
