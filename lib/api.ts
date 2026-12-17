import { z } from 'zod';
import { ProductoSchema } from '@/packages/utils';

// Funciones del navegador (las usan los Client Components con
// TanStack Query). Llaman a NUESTRA API (los Route Handlers de
// app/api), nunca directo a la base de datos ni a APIs de terceros.
// Validan la respuesta con Zod: si llega algo raro, lanzan error
// y useQuery lo muestra en isError.

// GET /api/productos?q=… (el Route Handler de la clase 4).
// Sin texto, pide /api/productos: todos los productos.
export async function pedirProductos(q: string) {
  const res = await fetch(
    `/api/productos${q ? `?q=${encodeURIComponent(q)}` : ''}`,
  );

  if (!res.ok) {
    throw new Error('Error al obtener los productos');
  }

  // La API devuelve una lista: por eso .array()
  return ProductoSchema.array().parse(await res.json());
}

// Forma de la respuesta de /api/cambio
const TasaSchema = z.object({
  moneda: z.string(),
  tasa: z.number(),
  fecha: z.string(),
});

// GET /api/cambio?moneda=COP → cuántos pesos vale 1 dólar
export async function pedirTasa(moneda: string) {
  const res = await fetch(
    `/api/cambio?moneda=${encodeURIComponent(moneda)}`,
  );

  if (!res.ok) {
    throw new Error('Error al obtener la tasa de cambio');
  }

  return TasaSchema.parse(await res.json());
}
