// Clase 7: los cálculos del carrito salen de los componentes a
// funciones puras. Antes, ResumenCarrito sumaba el total y
// Encabezado las unidades, cada uno a su manera; ahora los dos
// usan estas funciones, que se prueban sin pintar nada
// (ver carrito.test.ts).
import { LineaSchema, type Linea } from './esquemas.ts';

// Total a pagar: precio × cantidad de cada línea
// totalDe([{ producto: { price: 10 }, cantidad: 2 }]) → 20
export function totalDe(lineas: Linea[]): number {
  return lineas.reduce(
    (suma, l) => suma + l.producto.price * l.cantidad,
    0,
  );
}

// Unidades en total (2 mascaras + 1 perfume → 3)
export function unidadesDe(lineas: Linea[]): number {
  return lineas.reduce((n, l) => n + l.cantidad, 0);
}

// Cuántas unidades de un producto hay en el carrito (0 si no está)
export function cantidadDe(lineas: Linea[], id: number): number {
  return lineas.find((l) => l.producto.id === id)?.cantidad ?? 0;
}

// Limpia lo que se leyó de localStorage antes de usarlo:
//   - si no es una lista, se descarta todo (carrito vacío)
//   - se quedan solo las líneas válidas según LineaSchema
//   - ninguna línea pasa del stock del producto
// Así un dato viejo o corrupto no rompe la página ni muestra
// «Total: $NaN»: en el peor caso, el carrito empieza vacío.
export function lineasValidas(guardado: unknown): Linea[] {
  if (!Array.isArray(guardado)) return [];
  // flatMap: cada dato da una lista con 0 o 1 líneas; así se
  // valida y se descarta en un solo paso
  return guardado.flatMap((dato) => {
    const resultado = LineaSchema.safeParse(dato);
    if (!resultado.success) return [];
    const { producto, cantidad } = resultado.data;
    const tope = Math.min(cantidad, producto.stock);
    return tope > 0 ? [{ producto, cantidad: tope }] : [];
  });
}
