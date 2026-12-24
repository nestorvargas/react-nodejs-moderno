'use client'; // los error boundaries son Client Components

import { MensajeError } from '@/components/MensajeError';

// Clase 7: el error boundary de TODAS las páginas que no tienen uno
// propio (/, /buscar, /carrito, /deseos…). Next.js envuelve cada
// página en un error boundary con este archivo: si algo falla al
// pintarla, se muestra esto EN LUGAR de la página.
// No envuelve app/layout.tsx (el que está en su misma carpeta):
// por eso el encabezado, el menú y el pie siguen en pie.
// Si falla el layout mismo, lo atrapa global-error.tsx.
//
// Next.js 16.5: las props son error (unknown) y retry.
type Props = { error: unknown; retry: () => void };

export default function ErrorPagina({ error, retry }: Props) {
  return (
    <MensajeError
      titulo="Algo salió mal"
      descripcion="No pudimos mostrar esta página. Inténtalo de nuevo en un momento."
      error={error}
      retry={retry}
    />
  );
}
