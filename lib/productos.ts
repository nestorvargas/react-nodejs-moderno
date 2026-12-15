// Clase 4 · Next.js y arquitectura híbrida: nuevo en esta clase.
/**
 * Acceso a los productos de dummyjson.
 *
 * Corre en el servidor (lo usan Server Components y el Route
 * Handler). Así la URL de la API y la validación nunca viajan al
 * navegador.
 */
import { cacheLife, cacheTag } from 'next/cache';
import {
  type Producto,
  RespuestaProductosSchema,
} from '@/packages/utils';

/** Dirección base de la API de productos. */
const URL_API = 'https://dummyjson.com/products';

// Corre en el servidor: el navegador nunca ve este código
/**
 * Trae los 12 productos del catálogo, validados con Zod.
 *
 * Paso a paso:
 * 1. 'use cache' guarda el resultado: la primera llamada va a
 *    dummyjson y las siguientes reutilizan la respuesta.
 * 2. cacheLife('hours') dice cuánto dura: se renueva cada hora.
 * 3. cacheTag('productos') le pone una etiqueta, para poder
 *    renovarla a mano con updateTag('productos') si hace falta.
 * 4. fetch pide los datos; si la API responde con error, se lanza
 *    un Error (Next.js muestra su página de error).
 * 5. parse valida la respuesta. Aquí sí se usa parse y no
 *    safeParse: si dummyjson manda algo raro es un problema del
 *    servidor, no del usuario, y es mejor que falle claro.
 *
 * @returns La lista de productos.
 * @throws Si la API falla o la respuesta no cumple el esquema.
 */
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
