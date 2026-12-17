import { createContext, useContext } from 'react';

export type Tema = 'claro' | 'oscuro';

// Lo que se comparte: el tema y cómo cambiarlo
type ValorTema = { tema: Tema; cambiarTema: () => void };

// El canal. Empieza en null: fuera del proveedor no hay tema
export const TemaContext = createContext<ValorTema | null>(
  null,
);

// Hook propio para leer el tema desde cualquier componente
export function useTema() {
  const valor = useContext(TemaContext);
  if (!valor)
    throw new Error('Falta <TemaProvider> en layout.tsx');
  return valor;
}
