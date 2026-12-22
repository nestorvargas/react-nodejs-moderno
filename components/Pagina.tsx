import type { ReactNode } from 'react';

// El marco de la página: centra todo y le da un ancho máximo.
// Clase 6: ya no pone la clase del tema (lo hace next-themes en
// <html>), así que dejó de ser Client Component. Y ya no es
// <main>: el <main> va solo alrededor del contenido, en el
// layout (accesibilidad, proyecto parte B).
export function Pagina({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-5xl p-4">{children}</div>
  );
}
