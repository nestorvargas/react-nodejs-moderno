import {
  type RespuestaProductos,
  RespuestaProductosSchema,
} from '../packages/utils/index.ts';

const URL_PRODUCTOS = 'https://dummyjson.com/products?limit=12';

// Pide los productos, revisa la respuesta y la valida con Zod.
// signal permite cancelar la petición (lo usa useProductos).
export async function pedirProductos(
  signal?: AbortSignal,
): Promise<RespuestaProductos> {
  const res = await fetch(URL_PRODUCTOS, { signal });
  if (!res.ok)
    throw new Error(`La API respondió ${res.status}`);
  return RespuestaProductosSchema.parse(await res.json());
}
