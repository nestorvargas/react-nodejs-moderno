/**
 * Esquemas Zod de la tienda.
 *
 * Cada esquema cumple dos funciones:
 * 1. En tiempo de ejecución, valida los datos (por ejemplo, los que llegan de un formulario o una API).
 * 2. En tiempo de compilación, genera los tipos de TypeScript con `z.infer`,
 *    así el tipo y la validación nunca se desincronizan.
 */
import { z } from "zod";

/**
 * Esquema de un producto del catálogo.
 *
 * - `id`: entero positivo.
 * - `nombre` y `categoria`: texto sin espacios sobrantes (`trim`) y no vacío.
 * - `precio`: número mayor o igual a 0.
 * - `descripcion`: texto, puede estar vacío.
 * - `stock` y `cantidad`: enteros mayores o iguales a 0.
 */
export const ProductoSchema = z.object({
  id: z.number().int().positive(),
  nombre: z.string().trim().min(1),
  precio: z.number().nonnegative(),
  descripcion: z.string().trim(),
  categoria: z.string().trim().min(1),
  stock: z.number().int().nonnegative(),
  cantidad: z.number().int().nonnegative(),
});

/** Producto ya validado; el tipo se deriva del esquema con `z.infer`. */
export type Producto = z.infer<typeof ProductoSchema>;

/** Datos para crear un producto: todo menos `cantidad`, que empieza en 0. */
export type NuevoProducto = Omit<Producto, "cantidad">;

/** Cambios parciales de un producto existente; el `id` no se puede modificar. */
export type CambiosProducto = Partial<Omit<Producto, "id">>;
