'use client';
import { RotateCcw, TriangleAlert } from 'lucide-react';
import Link from 'next/link';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Clase 7: el mensaje que muestran todos los error boundaries de la
// tienda (los error.tsx, global-error.tsx y LimiteError). Así todos
// los errores se ven y se comportan igual.
//
// Es Client Component porque los error boundaries de React lo son:
// el error puede pasar en el navegador y el botón «Reintentar»
// necesita onClick.

type Props = {
  titulo: string;
  descripcion: string;
  // Lo que se lanzó. Es unknown: puede ser un Error o cualquier otra
  // cosa (throw 'texto' también es válido en JavaScript)
  error: unknown;
  // Vuelve a pedir los datos y a pintar lo que falló
  retry: () => void;
  // pagina: ocupa el lugar de la página (título h2, enlace al
  // inicio). seccion: solo una parte de la página (título h3)
  nivel?: 'pagina' | 'seccion';
};

// En producción, Next.js NO manda al navegador el mensaje de un
// error del servidor (podría tener datos privados): manda uno
// genérico y un "digest", un código que aparece también en los
// registros del servidor. Mostrarlo ayuda a encontrar el error.
function codigoDe(error: unknown) {
  if (error instanceof Error && 'digest' in error) {
    return String(error.digest);
  }
  return null;
}

export function MensajeError({
  titulo,
  descripcion,
  error,
  retry,
  nivel = 'pagina',
}: Props) {
  // Aquí se avisaría a un servicio de errores (Sentry…).
  // useEffect: se registra una vez por error, no en cada pintado
  useEffect(() => {
    console.error(error);
  }, [error]);

  const Titulo = nivel === 'pagina' ? 'h2' : 'h3';
  const codigo = codigoDe(error);

  return (
    // role="alert": el lector de pantalla lo anuncia de inmediato,
    // aunque el foco esté en otro lado
    <div
      role="alert"
      className={cn(
        'flex flex-col items-start gap-3 rounded-3xl bg-slate-100 dark:bg-slate-800',
        nivel === 'pagina' ? 'p-6 sm:p-10' : 'p-4',
      )}
    >
      {/* Ícono en pastilla (como los atajos de la portada), en rojo */}
      <span className="grid size-12 place-items-center rounded-2xl bg-red-100 text-red-900 dark:bg-red-950 dark:text-red-100">
        <TriangleAlert aria-hidden="true" className="size-6" />
      </span>
      <Titulo
        className={cn(
          'font-bold text-balance',
          nivel === 'pagina' ? 'text-2xl' : 'text-lg',
        )}
      >
        {titulo}
      </Titulo>
      <p className="text-muted-foreground">{descripcion}</p>

      {/* En desarrollo, el mensaje real ayuda a depurar. En
          producción no se muestra: lo vería cualquier visitante */}
      {process.env.NODE_ENV === 'development' && error instanceof Error && (
        <p className="font-mono text-sm text-red-800 dark:text-red-300">
          {error.message}
        </p>
      )}
      {codigo && (
        <p className="text-sm text-muted-foreground">
          Código del error: <code className="font-mono">{codigo}</code>
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        {/* retry vuelve a pedir los datos y a pintar el segmento */}
        <Button onClick={() => retry()}>
          <RotateCcw aria-hidden="true" />
          Reintentar
        </Button>
        {nivel === 'pagina' && (
          <Link
            href="/"
            className="rounded-md text-sm font-medium text-blue-700 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:text-blue-300"
          >
            Volver al inicio
          </Link>
        )}
      </div>
    </div>
  );
}
