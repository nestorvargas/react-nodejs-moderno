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
export const CarritoContext =
  createContext<ValorCarrito | null>(null);

// Hook propio para leer el carrito desde cualquier componente
export function useCarrito() {
  const valor = useContext(CarritoContext);
  if (!valor)
    throw new Error('Falta <CarritoProvider> en app/layout.tsx');
  return valor;
}
