/** @jest-environment node */
import { beforeEach, describe, expect, test } from '@jest/globals';
import { obtenerProductos } from '@/lib/productos';
import { crearProducto } from '@/test/ayudas';
import { generateStaticParams } from './page';

// generateStaticParams le dice a Next.js qué páginas /productos/[id]
// generar al compilar (pnpm build). El detalle en sí (un Server
// Component async) se prueba con Playwright, en e2e/carrito.spec.ts
jest.mock('@/lib/productos', () => ({
  obtenerProductos: jest.fn(),
  obtenerProducto: jest.fn(),
}));

beforeEach(() => {
  jest.mocked(obtenerProductos).mockReset();
});

describe('generateStaticParams de /productos/[id]', () => {
  test('una ruta por producto, con el id como texto', async () => {
    jest.mocked(obtenerProductos).mockResolvedValue([
      crearProducto({ id: 1 }),
      crearProducto({ id: 12 }),
    ]);
    // Los params de la URL siempre son texto: '12', no 12
    expect(await generateStaticParams()).toEqual([{ id: '1' }, { id: '12' }]);
  });

  test('sin productos no genera ninguna ruta', async () => {
    jest.mocked(obtenerProductos).mockResolvedValue([]);
    expect(await generateStaticParams()).toEqual([]);
  });
});
