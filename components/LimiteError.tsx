'use client';
import { catchError, type ErrorInfo } from 'next/error';
import { MensajeError } from './MensajeError';

// Clase 7: un error boundary para UNA PARTE de la página.
//
// error.tsx reemplaza la página entera. A veces conviene algo más
// chico: si falla el buscador, el título de la página y el resto
// pueden seguir funcionando. Para eso, Next.js 16.5 trae
// catchError (de next/error): recibe el componente que se muestra
// si hay un error y devuelve un componente que envuelve a sus hijos.
//
// Uso (sirve también dentro de Server Components):
//   <LimiteError seccion="el buscador">
//     <BuscadorEnVivo />
//   </LimiteError>
//
// Ojo: como todo error boundary, solo atrapa errores AL PINTAR. Los
// errores de un onClick o de un fetch se manejan en su lugar
// (TanStack Query ya los muestra con isError).

// Primer argumento: las props del envoltorio (sin children).
// Segundo: el error y retry, que pone catchError.
function SiFalla({ seccion }: { seccion: string }, { error, retry }: ErrorInfo) {
  return (
    <MensajeError
      nivel="seccion"
      titulo={`No pudimos mostrar ${seccion}`}
      descripcion="El resto de la página sigue funcionando. Inténtalo de nuevo."
      error={error}
      retry={retry}
    />
  );
}

export const LimiteError = catchError(SiFalla);
