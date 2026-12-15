'use client';

import {
  startTransition,
  useOptimistic,
  useState,
} from 'react';
import { guardarDeseo } from '@/lib/deseos';

export function ListaDeseos() {
  const [deseos, setDeseos] = useState<string[]>([]);
  // optimistas = guardados + los que se están guardando
  const [optimistas, agregarOptimista] = useOptimistic(
    deseos,
    (actuales: string[], nuevo: string) => [
      ...actuales,
      `${nuevo} (guardando…)`,
    ],
  );

  async function agregar(datos: FormData) {
    const texto = String(datos.get('deseo') ?? '').trim();
    if (!texto) return;
    agregarOptimista(texto); // se ve al instante
    const guardado = await guardarDeseo(texto); // tarda 1 s
    startTransition(() =>
      setDeseos((prev) => [...prev, guardado]),
    ); // estado real
  }

  return (
    <form action={agregar} className="deseos">
      <input
        name="deseo"
        placeholder="¿Qué producto quieres?"
        aria-label="Deseo"
      />
      <button type="submit">Agregar deseo</button>
      <ul>
        {optimistas.map((d, i) => (
          <li key={i}>{d}</li>
        ))}
      </ul>
    </form>
  );
}
