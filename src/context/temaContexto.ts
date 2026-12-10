// contexto para temas de carrito usando blanco y oscuro, con useReducer y useContext
import {  createContext } from 'react';

export type Tema = 'blanco' | 'oscuro';

// lo que el contexto va a proporcionar: el tema actual y la funcion para cambiarlo
export type Valortema = {
  tema: Tema;
  cambiarTema: (tema: Tema) => void;
}

// por si no hay un proveedor, se puede usar un valor por defecto
export const TemaContext = createContext<Valortema | null>(null);

