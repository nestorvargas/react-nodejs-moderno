// Pendiente: GET /api/productos devolverá los productos en JSON

import type { NextRequest } from 'next/server';
import { obtenerProductos } from '@/lib/productos';
import { TODAS, filtrarProductos} from '@/packages/utils';

//GET /api/productos?q=mascara&categoria=beauty&min=10&max=100
export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const productos = await obtenerProductos();
  const lista = filtrarProductos(
    productos,
    params.get('q') ?? '',
    params.get('categoria') ?? TODAS,
  );

  return Response.json(lista);
}
