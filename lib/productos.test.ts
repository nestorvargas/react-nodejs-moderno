/** @jest-environment node */
import { afterEach, beforeEach, describe, expect, test } from '@jest/globals';
import { cacheLife, cacheTag } from 'next/cache';
import { crearProducto, respuestaJson } from '@/test/ayudas';
import { obtenerProducto, obtenerProductos } from './productos';

jest.mock('next/cache', () => ({ cacheLife: jest.fn(), cacheTag: jest.fn() }));

// dummyjson NO se llama: fetch falso
const fetchFalso = jest.fn<typeof fetch>();

beforeEach(() => {
  jest.spyOn(globalThis, 'fetch').mockImplementation(fetchFalso);
});

afterEach(() => {
  fetchFalso.mockReset();
  jest.restoreAllMocks();
  jest.clearAllMocks();
});

const mascara = crearProducto({ id: 1 });

describe('obtenerProductos', () => {
  test('pide 12 productos a dummyjson con 1 s de demora', async () => {
    fetchFalso.mockResolvedValue(respuestaJson({ products: [mascara] }));
    await obtenerProductos();
    expect(fetchFalso).toHaveBeenCalledWith(
      'https://dummyjson.com/products?limit=12&delay=1000',
    );
  });

  test('devuelve solo la lista products, validada', async () => {
    fetchFalso.mockResolvedValue(
      respuestaJson({ products: [mascara], total: 194, skip: 0, limit: 12 }),
    );
    await expect(obtenerProductos()).resolves.toEqual([mascara]);
  });

  test('usa la caché por horas con la etiqueta productos', async () => {
    fetchFalso.mockResolvedValue(respuestaJson({ products: [] }));
    await obtenerProductos();
    expect(cacheLife).toHaveBeenCalledWith('hours');
    expect(cacheTag).toHaveBeenCalledWith('productos');
  });

  test('lanza un error si la API falla', async () => {
    fetchFalso.mockResolvedValue(respuestaJson({}, 500));
    await expect(obtenerProductos()).rejects.toThrow('La API respondió 500');
  });

  test('Zod rechaza productos con forma incorrecta', async () => {
    fetchFalso.mockResolvedValue(respuestaJson({ products: [{ id: 1 }] }));
    await expect(obtenerProductos()).rejects.toThrow();
  });
});

describe('obtenerProducto', () => {
  const detalle = { ...mascara, description: 'Una máscara de pestañas' };

  test('pide el detalle por id y lo devuelve con la descripción', async () => {
    fetchFalso.mockResolvedValue(respuestaJson(detalle));
    await expect(obtenerProducto('1')).resolves.toEqual(detalle);
    expect(fetchFalso).toHaveBeenCalledWith('https://dummyjson.com/products/1');
  });

  test('codifica el id para la URL', async () => {
    fetchFalso.mockResolvedValue(respuestaJson({}, 404));
    await obtenerProducto('a/b');
    expect(fetchFalso).toHaveBeenCalledWith(
      'https://dummyjson.com/products/a%2Fb',
    );
  });

  test('devuelve null si dummyjson responde 404', async () => {
    fetchFalso.mockResolvedValue(respuestaJson({ message: 'not found' }, 404));
    await expect(obtenerProducto('9999')).resolves.toBeNull();
  });

  test('lanza un error con otros códigos de error', async () => {
    fetchFalso.mockResolvedValue(respuestaJson({}, 500));
    await expect(obtenerProducto('1')).rejects.toThrow('La API respondió 500');
  });

  test('Zod rechaza un detalle sin descripción', async () => {
    fetchFalso.mockResolvedValue(respuestaJson(mascara));
    await expect(obtenerProducto('1')).rejects.toThrow();
  });
});
