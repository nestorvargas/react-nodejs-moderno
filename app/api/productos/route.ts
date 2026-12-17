import type { NextRequest } from 'next/server';
import { obtenerProductos } from '@/lib/productos';
import { TODAS, filtrarProductos } from '@/packages/utils';

// GET /api/productos?q=mascara&categoria=beauty
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const productos = await obtenerProductos();
  const lista = filtrarProductos(
    productos,
    params.get('q') ?? '',
    params.get('categoria') ?? TODAS,
  );
  return Response.json(lista);
}
