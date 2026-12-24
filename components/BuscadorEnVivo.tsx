'use client';
import {
  keepPreviousData,
  useQuery,
} from '@tanstack/react-query';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { pedirProductos } from '@/lib/api';
import { TarjetaProducto } from './TarjetaProducto';

// Buscador de /buscar: filtra los productos mientras escribes.
// Dos tipos de estado:
// - el texto (q): estado local, con useState
// - los resultados: estado del servidor, con TanStack Query
export function BuscadorEnVivo() {
  const [q, setQ] = useState('');

  return (
    <>
      {/* Label visible + Input de shadcn. type="search" agrega
          la X para borrar en algunos navegadores */}
      <div className="mb-3 flex flex-col gap-2">
        <Label htmlFor="q">Buscar productos</Label>
        <Input
          id="q"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Por ejemplo: mascara"
        />
      </div>
      <Resultados q={q} />
    </>
  );
}

// Los productos que coinciden con q
function Resultados({ q }: { q: string }) {
  const { data, isPending, isError, error, isFetching } =
    useQuery({
      // Una entrada de caché por cada búsqueda: si vuelves a
      // escribir "mascara", la respuesta sale de la caché
      queryKey: ['productos', q],
      queryFn: () => pedirProductos(q),
      // Sin parpadeo: muestra los resultados anteriores mientras
      // llegan los nuevos
      placeholderData: keepPreviousData,
    });

  // isPending: la primera carga, todavía no hay datos
  if (isPending) return <p>Cargando...</p>;
  if (isError)
    return <p role="alert">Error: {error.message}</p>;

  return (
    <>
      {/* role="status": el lector anuncia cuántos resultados hay
          cada vez que cambia la búsqueda */}
      <p role="status" className="mb-2">
        Resultados de la búsqueda: {data.length}{' '}
        {/* isFetching: ya hay datos y se está pidiendo otra vez */}
        {isFetching && '· Actualizando…'}
      </p>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((p, i) => (
          <li key={p.id}>
            <TarjetaProducto producto={p} arriba={i < 3} />
          </li>
        ))}
      </ul>
    </>
  );
}
