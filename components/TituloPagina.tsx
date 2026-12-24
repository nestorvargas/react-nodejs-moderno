import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

// El título (h2) de cada página: /productos, /buscar, /deseos…
// Antes cada página ponía un <h2> sin clases y se veía como texto
// normal. Ahora todas usan este componente, con el mismo tamaño y
// peso que los títulos de sección de la portada (text-2xl
// font-bold): si mañana cambia el estilo, se cambia aquí una vez.
// Es h2 porque el h1 es «Mi tienda» (en el encabezado).
// Sin 'use client': no tiene interacción, sirve en el servidor y
// en el cliente (error.tsx es Client Component).
type Props = { children: ReactNode; className?: string };

export function TituloPagina({ children, className }: Props) {
  return (
    <h2 className={cn('mb-4 text-2xl font-bold text-balance', className)}>
      {children}
    </h2>
  );
}
