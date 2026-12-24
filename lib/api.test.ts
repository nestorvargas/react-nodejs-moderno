import { afterEach, beforeEach, describe, expect, test } from '@jest/globals';
import { crearProducto, respuestaJson } from '@/test/ayudas';
import { pedirProductos, pedirTasa } from './api';

// Funciones del navegador: llaman a fetch. En las pruebas NUNCA se
// llama a la red de verdad: se cambia fetch por una función falsa
// (jest.fn) y se decide qué responde.
const fetchFalso = jest.fn<typeof fetch>();

beforeEach(() => {
  jest.spyOn(globalThis, 'fetch').mockImplementation(fetchFalso);
});

afterEach(() => {
  fetchFalso.mockReset();
  jest.restoreAllMocks();
});

describe('pedirProductos', () => {
  test('sin texto pide /api/productos (todos)', async () => {
    fetchFalso.mockResolvedValue(respuestaJson([]));
    await pedirProductos('');
    expect(fetchFalso).toHaveBeenCalledWith('/api/productos');
  });

  test('con texto lo manda en ?q= codificado para la URL', async () => {
    fetchFalso.mockResolvedValue(respuestaJson([]));
    await pedirProductos('lápiz & labial');
    expect(fetchFalso).toHaveBeenCalledWith(
      '/api/productos?q=l%C3%A1piz%20%26%20labial',
    );
  });

  test('devuelve la lista validada', async () => {
    const productos = [crearProducto({ id: 1 }), crearProducto({ id: 2 })];
    fetchFalso.mockResolvedValue(respuestaJson(productos));
    await expect(pedirProductos('')).resolves.toEqual(productos);
  });

  test('lanza un error si la respuesta no es ok', async () => {
    fetchFalso.mockResolvedValue(respuestaJson({ error: 'x' }, 500));
    await expect(pedirProductos('')).rejects.toThrow(
      'Error al obtener los productos',
    );
  });

  test('Zod rechaza una respuesta con forma incorrecta', async () => {
    // La API devuelve un objeto en lugar de una lista
    fetchFalso.mockResolvedValue(respuestaJson({ products: [] }));
    await expect(pedirProductos('')).rejects.toThrow();
  });

  test('Zod rechaza un producto inválido dentro de la lista', async () => {
    fetchFalso.mockResolvedValue(
      respuestaJson([crearProducto({ price: -5 })]),
    );
    await expect(pedirProductos('')).rejects.toThrow();
  });
});

describe('pedirTasa', () => {
  const tasa = { moneda: 'COP', tasa: 4000, fecha: 'Mon, 21 Dec 2026' };

  test('pide /api/cambio con la moneda', async () => {
    fetchFalso.mockResolvedValue(respuestaJson(tasa));
    await pedirTasa('COP');
    expect(fetchFalso).toHaveBeenCalledWith('/api/cambio?moneda=COP');
  });

  test('devuelve { moneda, tasa, fecha }', async () => {
    fetchFalso.mockResolvedValue(respuestaJson(tasa));
    await expect(pedirTasa('COP')).resolves.toEqual(tasa);
  });

  test('lanza un error si la respuesta no es ok', async () => {
    fetchFalso.mockResolvedValue(respuestaJson({ error: 'x' }, 502));
    await expect(pedirTasa('COP')).rejects.toThrow(
      'Error al obtener la tasa de cambio',
    );
  });

  test('Zod rechaza una tasa que no es número', async () => {
    fetchFalso.mockResolvedValue(respuestaJson({ ...tasa, tasa: '4000' }));
    await expect(pedirTasa('COP')).rejects.toThrow();
  });
});
