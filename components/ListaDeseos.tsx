'use client';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useQuitarDeseo } from '@/hooks/useQuitarDeseo';
import { pedirDeseos } from '@/lib/apiDeseos';

// La lista de /deseos. Usa la misma queryKey ['deseos'] que
// BotonDeseo: comparten la caché, así que lo que agregas en
// /productos ya aparece aquí sin pedirlo otra vez.
export function ListaDeseos() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['deseos'],
    queryFn: pedirDeseos,
  });
  // Los hooks van antes de los if (reglas de los hooks)
  const quitar = useQuitarDeseo();

  if (isPending) return <p>Cargando deseos…</p>;
  if (isError)
    return <p role="alert">Error: {error.message}</p>;

  return (
    <>
      {/* Si el DELETE falla, useQuitarDeseo devuelve el producto
          a la lista y aquí se avisa */}
      {quitar.isError && (
        <p role="alert">
          No se pudo quitar: volvió a la lista.
        </p>
      )}
      {data.length === 0 && <p>Todavía no tienes deseos.</p>}
      <ul className="flex flex-col gap-2">
        {data.map((p) => (
          <li key={p.id} className="flex items-center gap-3">
            <Link
              href={`/productos/${p.id}`}
              className="underline"
            >
              {p.title}
            </Link>
            <span>${p.price}</span>
            {/* Desaparece al instante (actualización optimista) */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => quitar.mutate(p.id)}
            >
              Quitar
              <span className="sr-only"> {p.title}</span>
            </Button>
          </li>
        ))}
      </ul>
    </>
  );
}
