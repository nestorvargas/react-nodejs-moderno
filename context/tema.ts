// Clase 3 · React a profundidad (contexto y hook useTema).
// Clase 4: se copió sin cambios. Aún no se usa.
/**
 * Contexto del tema claro u oscuro y el hook useTema (de la
 * clase 3). No es un componente: no lleva 'use client'.
 */
import { createContext, useContext } from 'react';

/** Los dos temas posibles. */
export type Tema = 'claro' | 'oscuro';

// Lo que se comparte: el tema y cómo cambiarlo
type ValorTema = { tema: Tema; cambiarTema: () => void };

// El canal. Empieza en null: fuera del proveedor no hay tema
/** El contexto del tema; vale null fuera de <TemaProvider>. */
export const TemaContext = createContext<ValorTema | null>(
  null,
);

// Hook propio para leer el tema desde cualquier componente
/**
 * Lee el tema y la función para cambiarlo.
 *
 * @throws Si falta <TemaProvider>. El mensaje dice main.tsx
 *   porque viene de la versión con Vite.
 */
export function useTema() {
  const valor = useContext(TemaContext);
  if (!valor)
    throw new Error('Falta <TemaProvider> en main.tsx');
  return valor;
}
