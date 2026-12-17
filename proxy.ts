import { type NextRequest, NextResponse } from 'next/server';

// Corre antes de la ruta: la URL vieja /catalogo
// lleva a /productos
export function proxy(request: NextRequest) {
  const destino = new URL('/productos', request.url);
  return NextResponse.redirect(destino);
}

export const config = { matcher: '/catalogo/:path*' };
