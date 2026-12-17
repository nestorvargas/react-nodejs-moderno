import { createContext, use } from 'react';

// El tema sigue con Context: cambia poco y lo necesita toda la página
// (Pagina pone la clase "oscuro" y Encabezado tiene el botón).

export type Tema = 'claro' | 'oscuro';

// Lo que se comparte: el tema y cómo cambiarlo
type ValorTema = { tema: Tema; cambiarTema: () => void };

// El canal. Empieza en null: fuera del proveedor no hay tema
export const TemaContext = createContext<ValorTema | null>(
  null,
);

// Hook propio para leer el tema desde cualquier componente.
// React 19: use() lee el contexto, igual que useContext.
export function useTema() {
  const valor = use(TemaContext);
  if (!valor)
    throw new Error(
      'Falta <TemaProvider> en app/providers.tsx',
    );
  return valor;
}
