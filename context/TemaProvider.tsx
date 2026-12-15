'use client';
// Clase 3 · React a profundidad (useState y Context).
// Clase 4: se le agregó 'use client' para usarlo en Next.js. Aún no se usa.

/**
 * Proveedor del tema claro u oscuro (de la clase 3). Todavía no
 * está en el layout de Next.js.
 *
 * Client Component porque usa useState.
 */

import { useState, type ReactNode } from 'react';
import { TemaContext, type Tema } from './tema';

// Guarda el tema con useState y lo reparte
// a todo lo que tenga adentro (children)
/**
 * @param props.children - Todo lo que puede leer el tema con
 *   useTema().
 */
export function TemaProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [tema, setTema] = useState<Tema>('claro');
  // setTema con una función (t) => …: usa el valor más reciente
  // del tema, aunque haya varios cambios seguidos.
  const cambiarTema = () =>
    setTema((t) => (t === 'claro' ? 'oscuro' : 'claro'));
  return (
    <TemaContext value={{ tema, cambiarTema }}>
      {children}
    </TemaContext>
  );
}
