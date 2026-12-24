'use client';
import { type ReactNode, useEffect, useState } from 'react';

// Clase 7: enciende la API falsa del buscador (MSW) en el navegador.
// Solo si se cumplen las dos cosas:
//   - NEXT_PUBLIC_API_FALSA=1 en .env.local
//   - estamos en `pnpm dev` (en producción nunca: ahí se quiere
//     la API de verdad)
// Next.js reemplaza process.env.… por su valor al compilar: en
// producción esta constante es false y el import de MSW de abajo
// nunca se ejecuta.
const activa =
  process.env.NODE_ENV === 'development' &&
  process.env.NEXT_PUBLIC_API_FALSA === '1';

// Envuelve lo que hace fetch a la API (en /buscar, el buscador).
// Con la API falsa activa, espera a que el Service Worker esté
// listo antes de pintar: si el buscador pidiera /api/productos
// antes, la petición iría al servidor de verdad.
export function ApiFalsa({ children }: { children: ReactNode }) {
  // Sin API falsa: listo desde el principio (no cambia nada)
  const [lista, setLista] = useState(!activa);

  useEffect(() => {
    if (!activa) return;
    let montado = true;
    // import() dinámico: MSW solo se descarga si se usa
    void Promise.all([
      import('@/mocks/navegador'),
      import('@/mocks/manejadores'),
    ]).then(async ([{ encenderApiFalsa, trabajador }, { crearBuscadorFalso }]) => {
      // Solo el buscador: deseos y tasa de cambio siguen yendo a
      // los Route Handlers de verdad (onUnhandledFrame: 'bypass')
      trabajador.use(crearBuscadorFalso());
      await encenderApiFalsa();
      if (montado) setLista(true);
    });
    return () => {
      montado = false;
    };
  }, []);

  if (!lista) return <p>Encendiendo la API falsa…</p>;

  return (
    <>
      {/* Un aviso visible: que nadie confunda los datos falsos
          con los de verdad */}
      {activa && (
        <p className="mb-3 inline-flex rounded-full bg-amber-100 px-3 py-1 text-sm text-amber-950 dark:bg-amber-900 dark:text-amber-50">
          Usando la API falsa del buscador (mocks/)
        </p>
      )}
      {children}
    </>
  );
}
