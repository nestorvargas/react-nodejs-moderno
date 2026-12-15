import { useEffect, useState } from 'react';
import { pedirProductos } from '../api/productos';
import type { Producto } from '../types';

// Hook propio: trae los productos y maneja la carga y el error
export function useProductos() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const control = new AbortController(); // para cancelar
    pedirProductos(control.signal)
      .then((datos) => setProductos(datos.products))
      .catch((e: unknown) => {
        // cancelar no es un error (StrictMode lo hace)
        if (!control.signal.aborted)
          setError(e instanceof Error ? e.message : String(e));
      })
      .finally(() => {
        if (!control.signal.aborted) setCargando(false);
      });
    return () => control.abort(); // limpieza al desmontar
  }, []); // [] = solo una vez, al aparecer

  return { productos, cargando, error };
}
