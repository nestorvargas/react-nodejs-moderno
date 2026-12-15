// Clase 4 · Next.js y arquitectura híbrida: nuevo en esta clase.
// Pendiente: GET /api/productos devolverá los productos en JSON

/**
 * Route Handler: GET /api/productos
 *
 * Un archivo route.ts dentro de app/ crea una URL que responde
 * datos (aquí JSON) en lugar de una página. Corre en el servidor.
 * Sirve para que otros programas (otra app, el navegador con
 * fetch, una app móvil) pidan los productos ya filtrados.
 */
import type { NextRequest } from 'next/server';
import { obtenerProductos } from '@/lib/productos';
import { TODAS, filtrarProductos} from '@/packages/utils';

//GET /api/productos?q=mascara&categoria=beauty&min=10&max=100
/**
 * Responde a GET /api/productos con los productos filtrados.
 *
 * El nombre GET no es casual: Next.js ejecuta la función que se
 * llama igual que el método HTTP de la petición (GET, POST…).
 *
 * @param req - La petición. `req.nextUrl.searchParams` trae los
 *   parámetros de la URL (lo que va después de `?`).
 * @returns Una respuesta con la lista en JSON.
 *
 * @example
 * // GET /api/productos?q=mascara&categoria=beauty
 * // → [{ "id": 1, "title": "Essence Mascara Lash Princess", … }]
 */
export async function GET(req: NextRequest) {
  // Paso 1 · Leer los filtros de la URL. Si un parámetro no viene,
  // get() devuelve null; por eso abajo se usa ?? con un valor por
  // defecto (texto vacío o TODAS = no filtrar).
  const params = req.nextUrl.searchParams;
  // Paso 2 · Traer los productos. Se reutiliza la función con
  // caché del catálogo: no se llama a dummyjson en cada petición.
  const productos = await obtenerProductos();
  // Paso 3 · Filtrar con la misma función pura que usa el resto
  // de la tienda (packages/utils): una sola regla para todos.
  const lista = filtrarProductos(
    productos,
    params.get('q') ?? '',
    params.get('categoria') ?? TODAS,
  );

  // Paso 4 · Response.json arma la respuesta y le pone el
  // encabezado Content-Type: application/json.
  return Response.json(lista);
}
