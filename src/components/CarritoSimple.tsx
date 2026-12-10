// importar librerias de react useReducer

import { useReducer } from 'react';

// importar tipos de producto
import type { Producto } from '../types';

// importar api use
import { useApi } from './ApiUse.tsx';

type Accion =
  | { tipo: 'agregar'; producto: Producto}// agregar producto al carrito
  | { tipo: 'quitar'; id: number }// quitar solo un producto del carrito
  | {tipo: 'vaciar'}; // vaciar carrito

// reducer para manejar el estado del carrito
// recibe el estado actual (items) y la accion a realizar, y devuelve el nuevo estado
// funcion carritoReducer que recibe el estado actual (items) y la accion a realizar, y devuelve el nuevo estado
function carritoReducer(items: Producto[], accion: Accion): Producto[] {
  switch (accion.tipo) {
    case 'agregar':
      return [...items, accion.producto];
    case 'quitar':
      // quitar solo un producto del carrito, filtrando por id
      return items.filter((item) => item.id !== accion.id);
    case 'vaciar':
      return [];
    default:
      return items;
  }
}

export function CarritoSimple() {

  const { productos, cargando } = useApi();

  // usar useReducer para manejar el estado del carrito
  const [items, dispatch] = useReducer(carritoReducer, []);

  // mostrar cantidad de productos en el carrito

  const total = items.reduce((acc, item) => acc + item.price, 0);

  return (
    <div>
      <h2>Productos</h2>
      {cargando ? (
        <p>Cargando productos…</p>
      ) : (
        <ul>
          {productos.map((producto) => (
            <li key={producto.id}>
              {producto.title} - ${producto.price}
              <button onClick={() => dispatch({ tipo: 'agregar', producto })}>Agregar al carrito</button>
            </li>
          ))}
        </ul>
      )}
      <hr />
      <h1>Carrito Simple</h1>
      <p>Total: ${total}</p>
      <button onClick={() => dispatch({ tipo: 'vaciar' })}>Vaciar carrito</button>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item.title} - ${item.price}
            <button onClick={() => dispatch({ tipo: 'quitar', id: item.id })}>Quitar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
