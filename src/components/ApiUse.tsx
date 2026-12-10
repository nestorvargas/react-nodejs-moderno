// traer datos api con useEffect
import { useEffect, useState } from "react";

// tipo Producto de la tienda (id, title, price, …)
import type { Producto } from "../types";

// api
const API_URL = "https://dummyjson.com/products";

/**
 * Hook propio que trae los productos de la API con `useEffect`.
 *
 * Solo maneja los datos; quien lo use decide cómo mostrarlos.
 * Su nombre empieza por `use` porque usa otros hooks (`useState`, `useEffect`):
 * así React y ESLint saben que debe seguir las reglas de los hooks.
 *
 * @returns `productos` (la lista), `cargando` (`true` mientras llega la
 *   respuesta) y `error` (el error si la petición falla, o `null`).
 *
 * @example
 * const { productos, cargando, error } = useApi();
 */
export function useApi() {
  //los tres estados
  const [error, setError] = useState<Error | null>(null);
  const [cargando, setCargando] = useState(true);
  const [productos, setProductos] = useState<Producto[]>([]);

  // uso o control con AbortController
  useEffect(() => {
    const control = new AbortController();

    async function cargarDatos() {
      try {
        const res = await fetch(API_URL, { signal: control.signal });

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const datos = await res.json();
        //funcion setProductos para actualizar el estado de productos
        setProductos(datos.products);
      } catch {
        // si NO se canceló, es un error real: se guarda para mostrarlo
        if (!control.signal.aborted) {
          setError(new Error("No se pudo cargar"));
        }
      } finally {
        if (!control.signal.aborted) {
          setCargando(false);
        }
      }
    }
    cargarDatos();

    // limpiar el efecto
    return () => {
      control.abort();
    };

  }, []);

  // un hook no devuelve JSX: devuelve los datos para que otro componente los pinte
  return { productos, cargando, error };
}
