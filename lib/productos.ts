import { cacheLife, cacheTag } from 'next/cache';
import { z } from 'zod';
import {
  type Producto,
  ProductoSchema,
  RespuestaProductosSchema,
} from '@/packages/utils';

// Clase 7: la URL sale de una variable de entorno PRIVADA
// (sin NEXT_PUBLIC_): solo existe en el servidor. Si no está
// definida, se usa dummyjson. Ver .env.example
const URL_API =
  process.env.API_PRODUCTOS_URL ??
  'https://dummyjson.com/products';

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

// El detalle trae también la descripción
const DetalleSchema = ProductoSchema.extend({
  description: z.string(),
});
export type Detalle = z.infer<typeof DetalleSchema>;

// null si dummyjson responde 404 (no existe)
export async function obtenerProducto(
  id: string,
): Promise<Detalle | null> {
  'use cache';
  cacheLife('hours');
  cacheTag('productos');
  const res = await fetch(
    `${URL_API}/${encodeURIComponent(id)}`,
  );
  if (res.status === 404) return null;
  if (!res.ok)
    throw new Error(`La API respondió ${res.status}`);
  return DetalleSchema.parse(await res.json());
}
