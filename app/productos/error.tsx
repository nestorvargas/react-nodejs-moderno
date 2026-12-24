'use client'; // los error boundaries son Client Components

import { MensajeError } from '@/components/MensajeError';

// Clase 7: si algo falla al pintar /productos o /productos/[id]
// (por ejemplo, la API no responde), Next.js muestra esto en
// lugar de la página. El encabezado y el menú siguen en pie.
// Es más específico que app/error.tsx: el error "sube" hasta el
// error.tsx más cercano, y para /productos es este.
type Props = { error: unknown; retry: () => void };

export default function ErrorProductos({ error, retry }: Props) {
  return (
    <MensajeError
      titulo="No pudimos cargar los productos"
      descripcion="Revisa tu conexión e inténtalo de nuevo."
      error={error}
      retry={retry}
    />
  );
}
