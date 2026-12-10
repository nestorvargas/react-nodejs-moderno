// lista de productos
import { useApi } from './ApiUse.tsx';

/**
 * Lista de productos traídos de la API.
 *
 * Los datos los trae el hook `useApi` (en ApiUse.tsx); este componente solo
 * decide qué mostrar según los tres estados:
 * - `cargando`: mensaje mientras llega la respuesta.
 * - `error`: mensaje si la petición falló.
 * - `productos`: la lista cuando llegan los datos.
 */
export function Productos() {
  // los tres estados vienen del hook
  const { productos, cargando, error } = useApi();

  if (cargando) {
    return <p>Cargando productos…</p>;
  }

  if (error) {
    return <p>Error al cargar productos: {error.message}</p>;
  }

  return (
    <ul>
      {productos.map((producto) => (
        <li key={producto.id}>
          {producto.title} - ${producto.price}
        </li>
      ))}
    </ul>
  );
}
