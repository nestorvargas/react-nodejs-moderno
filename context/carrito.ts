import { createContext, use, type Dispatch } from 'react';
import type { Producto } from '../types';
import type { Accion } from './carritoReducer';

// Lo que se comparte: el carrito y cómo cambiarlo
type ValorCarrito = {
  items: Producto[];
  dispatch: Dispatch<Accion>;
};

// El canal. Empieza en null: fuera del proveedor no hay carrito
export const CarritoContext =
  createContext<ValorCarrito | null>(null);

// React 19: use() lee el contexto, igual que useContext
export function useCarrito() {
  const valor = use(CarritoContext);
  if (!valor)
    throw new Error(
      'Falta <CarritoProvider> en app/providers.tsx',
    );
  return valor;
}
