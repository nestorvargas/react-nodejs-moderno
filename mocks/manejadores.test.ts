import { describe, expect, test } from '@jest/globals';
import { pedirProductos } from '@/lib/api';
import { crearProducto } from '@/test/ayudas';
import { servidor } from '@/test/servidor';
import { catalogoFalso } from './catalogo';
import { crearBuscadorFalso } from './manejadores';

// La API falsa también se prueba: si respondiera distinto que la
// de verdad, las pruebas y Storybook mentirían.
// pedirProductos es la función real del navegador (lib/api.ts):
// hace el fetch y valida con Zod, igual que en /buscar.

describe('buscador falso (GET /api/productos)', () => {
  test('sin texto devuelve todo el catálogo', async () => {
    expect(await pedirProductos('')).toEqual(catalogoFalso);
  });

  test('filtra por el título, sin importar mayúsculas', async () => {
    const resultado = await pedirProductos('RED');
    expect(resultado.map((p) => p.title)).toEqual([
      'Red Lipstick',
      'Red Nail Polish',
    ]);
  });

  test('sin coincidencias devuelve una lista vacía', async () => {
    expect(await pedirProductos('zzz')).toEqual([]);
  });

  test('el catálogo pasa la validación de Zod (ProductoSchema)', async () => {
    // pedirProductos lanzaría un error si un producto no fuera válido
    await expect(pedirProductos('')).resolves.toHaveLength(12);
  });

  test('filtra por categoría, como la ruta real', async () => {
    const res = await fetch('/api/productos?categoria=furniture');
    const lista = (await res.json()) as { category: string }[];
    expect(lista).toHaveLength(2);
    expect(lista.every((p) => p.category === 'furniture')).toBe(true);
  });

  test('acepta otro catálogo', async () => {
    const solo = crearProducto({ id: 99, title: 'Solo este' });
    servidor.use(crearBuscadorFalso({ productos: [solo], demora: 0 }));
    expect(await pedirProductos('')).toEqual([solo]);
  });

  test('con fallar: true responde 500 y pedirProductos lanza el error', async () => {
    servidor.use(crearBuscadorFalso({ fallar: true, demora: 0 }));
    await expect(pedirProductos('')).rejects.toThrow(
      'Error al obtener los productos',
    );
  });
});
