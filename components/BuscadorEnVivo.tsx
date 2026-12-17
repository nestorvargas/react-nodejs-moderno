'use client';
import {
  keepPreviousData,
  useQuery,
} from '@tanstack/react-query';
import { useState } from 'react';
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
      <div className="mb-3 flex gap-2">
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar productos..."
          aria-label="Buscar"
          className="w-full rounded border px-2 py-1"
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
  if (isError) return <p role="alert">Error: {error.message}</p>;

  return (
    <>
      <p>
        Resultados de la búsqueda: {data.length}{' '}
        {/* isFetching: ya hay datos y se está pidiendo otra vez */}
        {isFetching && '· Actualizando…'}
      </p>
      <section className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-3">
        {data.map((p) => (
          <TarjetaProducto key={p.id} producto={p} />
        ))}
      </section>
    </>
  );
}
