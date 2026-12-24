import { screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, test } from '@jest/globals';
import { pedirTasa } from '@/lib/api';
import { pedirDeseos } from '@/lib/apiDeseos';
import { obtenerProductos } from '@/lib/productos';
import { crearProducto, renderConQuery } from '@/test/ayudas';
import { ListaProductos } from './ListaProductos';

// ListaProductos es un Server Component async: React en jsdom no
// lo puede pintar tal cual. Pero un componente es una función:
// la llamamos, esperamos el JSX que devuelve y pintamos ESO.
// (Las páginas async completas se prueban con Playwright, en e2e/)
jest.mock('@/lib/productos', () => ({ obtenerProductos: jest.fn() }));
// Las tarjetas traen PrecioCop y BotonDeseo, que piden datos
jest.mock('@/lib/api', () => ({ pedirTasa: jest.fn() }));
jest.mock('@/lib/apiDeseos', () => ({
  pedirDeseos: jest.fn(),
  agregarDeseo: jest.fn(),
}));

// n productos con id y título distintos
const productos = (n: number) =>
  Array.from({ length: n }, (_, i) =>
    crearProducto({ id: i + 1, title: `Producto ${i + 1}` }),
  );

async function pintarLista() {
  const ui = await ListaProductos();
  return renderConQuery(ui);
}

beforeEach(() => {
  jest.mocked(obtenerProductos).mockReset();
  jest.mocked(pedirTasa).mockResolvedValue({ moneda: 'COP', tasa: 4000, fecha: '' });
  jest.mocked(pedirDeseos).mockResolvedValue([]);
});

describe('ListaProductos', () => {
  test('sin productos lo dice', async () => {
    jest.mocked(obtenerProductos).mockResolvedValue([]);
    await pintarLista();
    expect(screen.getByText('No hay productos')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  test('pinta una tarjeta por producto, en el mismo orden', async () => {
    jest.mocked(obtenerProductos).mockResolvedValue(productos(6));
    await pintarLista();
    const titulos = screen
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent);
    expect(titulos).toEqual([
      'Producto 1',
      'Producto 2',
      'Producto 3',
      'Producto 4',
      'Producto 5',
      'Producto 6',
    ]);
  });

  test('solo las 4 primeras fotos cargan sin esperar (la primera fila)', async () => {
    jest.mocked(obtenerProductos).mockResolvedValue(productos(6));
    await pintarLista();
    // Las tarjetas son los <li> de la lista principal
    const tarjetas = within(screen.getAllByRole('list')[0]).getAllByRole('listitem');
    const carga = tarjetas.map(
      (li) => within(li).getByRole('img').getAttribute('loading'),
    );
    expect(carga).toEqual(['eager', 'eager', 'eager', 'eager', 'lazy', 'lazy']);
  });
});
