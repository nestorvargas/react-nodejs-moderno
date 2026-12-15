'use client';
// Clase 3 · React a profundidad (useReducer y Context).
// Clase 4: se le agregó 'use client' para usarlo en Next.js.

/**
 * Proveedor del carrito: guarda el carrito y lo reparte.
 *
 * Client Component porque usa useReducer (estado). Se pone en
 * app/layout.tsx para que todas las páginas compartan el mismo
 * carrito.
 */

import { useReducer, type ReactNode } from 'react';
import { CarritoContext } from './carrito';
import { carritoReducer } from './carritoReducer';

// Guarda el carrito con useReducer y lo reparte
// a todo lo que tenga adentro (children)
/**
 * @param props.children - Todo lo que puede leer el carrito.
 *   Pueden ser Server Components: pasarlos como children no los
 *   vuelve de cliente.
 */
export function CarritoProvider({
  children,
}: {
  children: ReactNode;
}) {
  // Por qué useReducer y no useState: el carrito cambia de varias
  // formas (agregar, quitar, vaciar). El reducer junta todas esas
  // reglas en un solo lugar (carritoReducer.ts) y los componentes
  // solo dicen QUÉ pasó con dispatch({ tipo: … }).
  const [items, dispatch] = useReducer(carritoReducer, []);
  // React 19: el contexto es la etiqueta (antes: .Provider)
  return (
    <CarritoContext value={{ items, dispatch }}>
      {children}
    </CarritoContext>
  );
}
