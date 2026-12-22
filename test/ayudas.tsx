// Ayudas compartidas por las pruebas: datos de ejemplo y un render
// con TanStack Query. No es una prueba (no termina en .test.tsx).
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';
import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import type { Producto } from '@/types';

// Un producto válido según ProductoSchema. Cada prueba cambia solo
// lo que le interesa: crearProducto({ stock: 0 })
export function crearProducto(cambios: Partial<Producto> = {}): Producto {
  return {
    id: 1,
    title: 'Essence Mascara Lash Princess',
    price: 9.99,
    stock: 5,
    discountPercentage: 7,
    category: 'beauty',
    thumbnail: 'https://cdn.dummyjson.com/product-images/1/thumbnail.webp',
    ...cambios,
  };
}

// Una respuesta de fetch falsa con cuerpo JSON
export function respuestaJson(cuerpo: unknown, status = 200) {
  return new Response(JSON.stringify(cuerpo), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

// Pinta el componente dentro de un QueryClientProvider NUEVO:
// cada prueba tiene su propia caché (no se mezclan datos) y
// retry: false para que un error se vea de inmediato.
export function renderConQuery(ui: ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
  return {
    queryClient,
    ...render(
      <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>,
    ),
  };
}
