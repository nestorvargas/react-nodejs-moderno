/**
 * Punto de entrada del paquete `utils`.
 *
 * Reexporta los esquemas y tipos, y ofrece funciones puras para trabajar con productos.
 * Importa desde aquí: `import { filtrarProductos, type Producto } from "./packages/utils/index.ts"`.
 */
import type { Producto } from "./esquemas.ts";

export * from "./esquemas.ts";
// Clase 7: funciones de precios (con sus pruebas en precios.test.ts)
export * from "./precios.ts";
// Clase 7: cálculos y validación del carrito (pruebas en carrito.test.ts)
export * from "./carrito.ts";

/** Valor del filtro de categoría que significa «todas las categorías». */
export const TODAS = "todas";

/**
 * Filtra productos por texto (en el título, sin importar mayúsculas) y por categoría.
 *
 * @param productos - Lista completa de productos.
 * @param busqueda - Texto a buscar; vacío no filtra.
 * @param categoria - Categoría exacta, o `TODAS` para no filtrar por categoría.
 * @returns Los productos que cumplen ambos filtros, en el mismo orden.
 *
 * @example
 * filtrarProductos(productos, "per", TODAS); // solo los que tienen «per» en el título
 */
export function filtrarProductos(
  productos: Producto[],
  busqueda: string,
  categoria: string,
): Producto[] {
  const texto = busqueda.trim().toLowerCase();
  return productos.filter(
    (p) =>
      p.title.toLowerCase().includes(texto) &&
      (categoria === TODAS || p.category === categoria),
  );
}

/**
 * Devuelve las categorías sin repetir, en el orden en que aparecen.
 *
 * @param productos - Lista de productos.
 * @returns Lista de categorías únicas, por ejemplo `["beauty", "fragrances"]`.
 */
export function categoriasDe(productos: Producto[]): string[] {
  return [...new Set(productos.map((p) => p.category))];
}
