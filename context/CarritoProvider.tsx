'use client';

import { useReducer, type ReactNode } from 'react';
import { CarritoContext } from './carrito';
import { carritoReducer } from './carritoReducer';

// Guarda el carrito con useReducer y lo reparte
// a todo lo que tenga adentro (children)
export function CarritoProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [items, dispatch] = useReducer(carritoReducer, []);
  // React 19: el contexto es la etiqueta (antes: .Provider)
  return (
    <CarritoContext value={{ items, dispatch }}>
      {children}
    </CarritoContext>
  );
}
