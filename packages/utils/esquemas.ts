/**
 * Esquemas Zod de la tienda.
 *
 * Cada esquema cumple dos funciones:
 * 1. En tiempo de ejecución, valida los datos que llegan de la API (dummyjson).
 * 2. En tiempo de compilación, genera los tipos de TypeScript con `z.infer`,
 *    así el tipo y la validación nunca se desincronizan.
 */
import { z } from "zod";

/**
 * Esquema de un producto de https://dummyjson.com/products.
 *
 * Solo se declaran los campos que usa la tienda; Zod descarta el resto.
 * - `id`: entero positivo.
 * - `title` y `category`: texto no vacío.
 * - `price` y `discountPercentage`: números mayores o iguales a 0.
 * - `stock`: entero mayor o igual a 0.
 * - `thumbnail`: URL de la imagen pequeña del producto.
 */
export const ProductoSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().trim().min(1),
  price: z.number().nonnegative(),
  stock: z.number().int().nonnegative(),
  discountPercentage: z.number().nonnegative(),
  category: z.string().trim().min(1),
  thumbnail: z.url(),
});

/** Respuesta de `GET /products`: la lista de productos (el resto de campos se ignora). */
export const RespuestaProductosSchema = z.object({
  products: z.array(ProductoSchema),
});

/** Producto ya validado; el tipo se deriva del esquema con `z.infer`. */
export type Producto = z.infer<typeof ProductoSchema>;

/** Respuesta ya validada de la API de productos. */
export type RespuestaProductos = z.infer<typeof RespuestaProductosSchema>;

/**
 * Esquema de una línea del carrito: un producto y cuántas unidades lleva.
 *
 * El carrito se guarda en `localStorage`, que el usuario (o una versión
 * vieja de la tienda) puede haber dejado con cualquier cosa: por eso lo
 * que se lee de ahí también se valida, igual que una respuesta de API.
 * - `cantidad`: entero mayor que 0 (una línea con 0 unidades no existe).
 */
export const LineaSchema = z.object({
  producto: ProductoSchema,
  cantidad: z.number().int().positive(),
});

/** Línea del carrito ya validada; el tipo se deriva del esquema. */
export type Linea = z.infer<typeof LineaSchema>;
