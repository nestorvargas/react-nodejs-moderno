'use client'; // los error boundaries son Client Components

import { MensajeError } from '@/components/MensajeError';
import './globals.css';

// Clase 7: el último recurso. Atrapa los errores de app/layout.tsx
// (el encabezado, el menú, los proveedores), que app/error.tsx no
// puede atrapar porque está DENTRO de ese layout.
//
// Cuando se muestra, reemplaza al layout raíz completo: por eso
// lleva su propio <html> y <body>, e importa los estilos.
// No hay encabezado ni tema (next-themes vive en el layout que
// falló): se ve en modo claro.
// Como es Client Component no puede exportar metadata: el título
// de la pestaña va con <title> (React lo sube al <head>).
type Props = { error: unknown; retry: () => void };

export default function ErrorGlobal({ error, retry }: Props) {
  return (
    <html lang="es">
      <body>
        <title>Error · Mi tienda</title>
        <main className="mx-auto max-w-5xl p-4">
          <MensajeError
            titulo="La tienda no pudo cargar"
            descripcion="Tuvimos un problema al abrir Mi tienda. Inténtalo de nuevo en un momento."
            error={error}
            retry={retry}
          />
        </main>
      </body>
    </html>
  );
}
