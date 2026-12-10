// para leer el tema de la app y cambiarlo, usando useContext y useReducer
import { useContext } from 'react';
import { TemaContext } from './temaContexto.ts';

export function useTema() {
  const valor = useContext(TemaContext);
  if (!valor) {
    throw new Error('Falta <TemaProvider> en main.tsx');
  }
  return valor;
}
