'use client';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { pedirDeseos } from '@/lib/apiDeseos';

export function ListaDeseos() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['deseos'],
    queryFn: pedirDeseos,
  });

  if (isPending) return <p>Cargando deseos…</p>;
  if (isError)
    return <p role="alert">Error: {error.message}</p>;
  if (data.length === 0)
    return <p>Todavía no tienes deseos.</p>;
  return (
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
        </li>
      ))}
    </ul>
  );
}
