'use client';
// Clase 3 · React a profundidad (useOptimistic).
// Clase 4: se le agregó 'use client' para usarlo en Next.js. Aún no se usa.

/**
 * Lista de deseos con actualización optimista (de la clase 3).
 * Todavía no se usa en Next.js.
 *
 * Client Component: usa useState y useOptimistic.
 */

import {
  startTransition,
  useOptimistic,
  useState,
} from 'react';
import { guardarDeseo } from '@/lib/deseos';

/**
 * Formulario para anotar productos deseados.
 *
 * Por qué useOptimistic: guardar tarda 1 segundo. En vez de que
 * el usuario espere sin ver nada, el deseo aparece al instante
 * con «(guardando…)». Cuando el guardado termina, pasa al estado
 * real y la versión optimista desaparece sola.
 */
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

  // Paso a paso al enviar el formulario:
  // 1. Lee y limpia el texto; si está vacío no hace nada.
  // 2. Lo muestra al instante (optimista).
  // 3. Espera a que se guarde.
  // 4. Lo pasa al estado real dentro de startTransition, para que
  //    React cambie la versión optimista por la real sin saltos.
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
