// Clase 3 · React a profundidad (contexto y hook useCarrito).
// Clase 4: el mensaje de error ahora apunta a app/layout.tsx.
/**
 * Contexto del carrito y el hook useCarrito.
 *
 * No lleva 'use client' porque no es un componente. Solo lo
 * importan Client Components (CarritoProvider, BotonAgregar,
 * ResumenCarrito…), así que termina en el navegador con ellos.
 */
import {
  createContext,
  useContext,
  type Dispatch,
} from 'react';
import type { Producto } from '../types';
import type { Accion } from './carritoReducer';

// Lo que se comparte: el carrito y cómo cambiarlo
type ValorCarrito = {
  items: Producto[];
  dispatch: Dispatch<Accion>;
};

// El canal. Empieza en null: fuera del proveedor no hay carrito
/**
 * El contexto del carrito.
 *
 * Por qué null al inicio: así useCarrito puede detectar que un
 * componente quedó fuera de <CarritoProvider> y dar un error claro.
 */
export const CarritoContext =
  createContext<ValorCarrito | null>(null);

// Hook propio para leer el carrito desde cualquier componente
/**
 * Lee el carrito desde cualquier Client Component.
 *
 * Por qué un hook propio y no useContext directo: revisa que el
 * proveedor exista y le entrega a TypeScript un valor sin null.
 *
 * @returns `{ items, dispatch }`.
 * @throws Si el componente no está dentro de <CarritoProvider>.
 *
 * @example
 * const { items, dispatch } = useCarrito();
 * dispatch({ tipo: 'vaciar' });
 */
export function useCarrito() {
  const valor = useContext(CarritoContext);
  if (!valor)
    throw new Error('Falta <CarritoProvider> en app/layout.tsx');
  return valor;
}
