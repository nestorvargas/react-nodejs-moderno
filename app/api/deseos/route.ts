import { z } from 'zod';
import { guardarDeseo, listarDeseos } from '@/lib/deseos';
import { obtenerProducto } from '@/lib/productos';

// Route Handlers de la lista de deseos (estado del servidor).
// El navegador los llama desde lib/apiDeseos.ts.

// Una respuesta de error con su código HTTP
const error = (mensaje: string, status: number) =>
  Response.json({ error: mensaje }, { status });

// GET /api/deseos → la lista de deseos
export async function GET() {
  return Response.json(await listarDeseos());
}

// Lo que debe traer el cuerpo del POST: { "id": 1 }
const Cuerpo = z.object({ id: z.number().int().positive() });

// POST /api/deseos con { "id": 1 } → agrega ese producto
export async function POST(request: Request) {
  // Si el cuerpo no es JSON, json() falla: lo tratamos como null
  const json = await request.json().catch(() => null);
  const cuerpo = Cuerpo.safeParse(json);
  // 400: la petición está mal hecha
  if (!cuerpo.success)
    return error('Falta el id del producto', 400);

  // Buscamos el producto completo en el catálogo (lib/productos.ts)
  const id = String(cuerpo.data.id);
  const producto = await obtenerProducto(id);
  // 404: ese id no existe en el catálogo
  if (!producto) return error('Ese producto no existe', 404);

  const deseo = await guardarDeseo(producto);
  // 201: se creó algo nuevo
  return Response.json(deseo, { status: 201 });
}
