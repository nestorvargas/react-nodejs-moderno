import { cacheLife, cacheTag } from 'next/cache';
import {
  type Producto,
  RespuestaProductosSchema,
} from '@/packages/utils';

const URL_API = 'https://dummyjson.com/products';

// Corre en el servidor: el navegador nunca ve este código
export async function obtenerProductos(): Promise<Producto[]> {
  'use cache';
  cacheLife('hours'); // se revalida cada hora
  cacheTag('productos'); // etiqueta para invalidarla
  // delay=1000: dummyjson tarda 1 s (simula una API lenta)
  const res = await fetch(`${URL_API}?limit=12&delay=1000`);
  if (!res.ok)
    throw new Error(`La API respondió ${res.status}`);
  return RespuestaProductosSchema.parse(await res.json())
    .products;
}
