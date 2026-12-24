import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test } from '@jest/globals';
import { pedirProductos, pedirTasa } from '@/lib/api';
import { pedirDeseos } from '@/lib/apiDeseos';
import { crearProducto, renderConQuery } from '@/test/ayudas';
import { BuscadorEnVivo } from './BuscadorEnVivo';

jest.mock('@/lib/api', () => ({ pedirProductos: jest.fn(), pedirTasa: jest.fn() }));
jest.mock('@/lib/apiDeseos', () => ({
  pedirDeseos: jest.fn(),
  agregarDeseo: jest.fn(),
}));

const mascara = crearProducto({ id: 1, title: 'Essence Mascara' });
const perfume = crearProducto({ id: 2, title: 'Chanel Perfume' });

beforeEach(() => {
  jest.mocked(pedirProductos).mockReset();
  // Un "servidor" falso que filtra por el texto, como /api/productos
  jest.mocked(pedirProductos).mockImplementation(async (q) =>
    [mascara, perfume].filter((p) =>
      p.title.toLowerCase().includes(q.toLowerCase()),
    ),
  );
  jest.mocked(pedirTasa).mockResolvedValue({ moneda: 'COP', tasa: 4000, fecha: '' });
  jest.mocked(pedirDeseos).mockResolvedValue([]);
});

describe('BuscadorEnVivo', () => {
  test('el campo de búsqueda tiene etiqueta visible', () => {
    renderConQuery(<BuscadorEnVivo />);
    expect(
      screen.getByRole('searchbox', { name: 'Buscar productos' }),
    ).toBeInTheDocument();
  });

  test('mientras llega la primera respuesta muestra «Cargando...»', () => {
    jest.mocked(pedirProductos).mockReturnValue(new Promise(() => {}));
    renderConQuery(<BuscadorEnVivo />);
    expect(screen.getByText('Cargando...')).toBeInTheDocument();
  });

  test('sin texto muestra todos y anuncia cuántos hay (role="status")', async () => {
    renderConQuery(<BuscadorEnVivo />);
    expect(await screen.findByRole('status')).toHaveTextContent(
      /Resultados de la búsqueda: 2/,
    );
    expect(pedirProductos).toHaveBeenCalledWith('');
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2);
  });

  test('al escribir filtra los resultados', async () => {
    const usuario = userEvent.setup();
    renderConQuery(<BuscadorEnVivo />);
    await screen.findByRole('status');

    await usuario.type(screen.getByRole('searchbox'), 'mascara');

    expect(await screen.findByText(/Resultados de la búsqueda: 1\b/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Essence Mascara' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Chanel Perfume' })).not.toBeInTheDocument();
    expect(pedirProductos).toHaveBeenLastCalledWith('mascara');
  });

  test('una búsqueda repetida sale al instante de la caché y se actualiza en segundo plano', async () => {
    const usuario = userEvent.setup();
    renderConQuery(<BuscadorEnVivo />);
    await screen.findByText(/Resultados de la búsqueda: 2\b/);
    const campo = screen.getByRole('searchbox');

    await usuario.type(campo, 'x');
    await screen.findByText(/Resultados de la búsqueda: 0\b/);

    // Desde ahora el "servidor" no responde: lo que se vea al
    // borrar el texto solo puede venir de la caché
    jest.mocked(pedirProductos).mockReturnValue(new Promise(() => {}));
    await usuario.clear(campo);

    // staleTime es 0: los datos guardados se muestran YA, y a la vez
    // se vuelven a pedir (isFetching → «· Actualizando…»)
    expect(screen.getByRole('status')).toHaveTextContent(
      /Resultados de la búsqueda: 2\s*· Actualizando…/,
    );
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2);
  });

  test('si la petición falla muestra el error con role="alert"', async () => {
    jest.mocked(pedirProductos).mockRejectedValue(
      new Error('Error al obtener los productos'),
    );
    renderConQuery(<BuscadorEnVivo />);
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Error: Error al obtener los productos',
    );
  });
});
