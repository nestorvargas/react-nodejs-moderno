import { type RespuestaProductos, RespuestaProductosSchema } from '../packages/utils/index.ts';

/** URL de la API pública de productos (los primeros 12). */
const URL_PRODUCTOS = 'https://dummyjson.com/products?limit=12';

/**
 * Pide los productos a la API, revisa la respuesta HTTP y la valida con Zod.
 *
 * @throws {Error} Si la API responde con un error HTTP.
 * @throws {z.ZodError} Si los datos no cumplen `RespuestaProductosSchema`.
 */
async function pedirProductos(): Promise<RespuestaProductos> {
  const res = await fetch(URL_PRODUCTOS);
  if (!res.ok) {
    throw new Error(`La API respondió ${res.status}`);
  }
  return RespuestaProductosSchema.parse(await res.json());
}

/**
 * Promesa con los productos, creada una sola vez al cargar el módulo.
 *
 * Debe vivir fuera de los componentes: si se creara dentro, cada render haría
 * una petición nueva y `use()` volvería a mostrar «Cargando…».
 */
export const promesaProductos: Promise<RespuestaProductos> = pedirProductos();
