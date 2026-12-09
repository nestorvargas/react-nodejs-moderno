/**
 * Punto de entrada del paquete `utils`.
 *
 * Reexporta los esquemas y tipos, y ofrece funciones para trabajar con productos.
 * Importa desde aquí: `import { crearProducto, type Producto } from "./packages/utils/index.ts"`.
 */
import { type NuevoProducto, type Producto, ProductoSchema } from "./esquemas.ts";

export * from "./esquemas.ts";

/**
 * Crea un producto válido con `cantidad` en 0.
 *
 * Valida los datos con `ProductoSchema.parse`, que además limpia los espacios
 * de `nombre`, `descripcion` y `categoria`.
 *
 * @param datos - Datos del producto, sin `cantidad`.
 * @returns El producto validado.
 * @throws {z.ZodError} Si algún dato no cumple el esquema (nombre vacío, precio negativo, etc.).
 *
 * @example
 * const p = crearProducto({ id: 1, nombre: "  Café ", precio: 12, descripcion: "", categoria: "Bebidas", stock: 5 });
 * // p.nombre === "Café", p.cantidad === 0
 */
export function crearProducto(datos: NuevoProducto): Producto {
  return ProductoSchema.parse({ ...datos, cantidad: 0 });
}
