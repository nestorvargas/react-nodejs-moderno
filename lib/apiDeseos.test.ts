import { afterEach, beforeEach, describe, expect, test } from '@jest/globals';
import { crearProducto, respuestaJson } from '@/test/ayudas';
import { agregarDeseo, pedirDeseos, quitarDeseo } from './apiDeseos';

// Igual que lib/api.test.ts: fetch falso, nada sale a la red.
const fetchFalso = jest.fn<typeof fetch>();

beforeEach(() => {
  jest.spyOn(globalThis, 'fetch').mockImplementation(fetchFalso);
});

afterEach(() => {
  fetchFalso.mockReset();
  jest.restoreAllMocks();
});

const mascara = crearProducto({ id: 1 });

describe('pedirDeseos', () => {
  test('hace GET /api/deseos y devuelve la lista validada', async () => {
    fetchFalso.mockResolvedValue(respuestaJson([mascara]));
    await expect(pedirDeseos()).resolves.toEqual([mascara]);
    expect(fetchFalso).toHaveBeenCalledWith('/api/deseos');
  });

  test('el error incluye el código HTTP', async () => {
    fetchFalso.mockResolvedValue(respuestaJson({}, 503));
    await expect(pedirDeseos()).rejects.toThrow('Error 503');
  });

  test('Zod rechaza una respuesta con forma incorrecta', async () => {
    fetchFalso.mockResolvedValue(respuestaJson([{ id: 'uno' }]));
    await expect(pedirDeseos()).rejects.toThrow();
  });
});

describe('agregarDeseo', () => {
  test('hace POST /api/deseos con { id } en JSON', async () => {
    fetchFalso.mockResolvedValue(respuestaJson(mascara, 201));
    await expect(agregarDeseo(1)).resolves.toEqual(mascara);
    expect(fetchFalso).toHaveBeenCalledWith('/api/deseos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: 1 }),
    });
  });

  test('lanza un error si la respuesta no es ok', async () => {
    fetchFalso.mockResolvedValue(respuestaJson({ error: 'x' }, 404));
    await expect(agregarDeseo(999)).rejects.toThrow(
      'No se pudo guardar el deseo',
    );
  });

  test('Zod rechaza un producto con forma incorrecta', async () => {
    fetchFalso.mockResolvedValue(respuestaJson({ ok: true }, 201));
    await expect(agregarDeseo(1)).rejects.toThrow();
  });
});

describe('quitarDeseo', () => {
  test('hace DELETE /api/deseos/:id y no devuelve nada', async () => {
    fetchFalso.mockResolvedValue(new Response(null, { status: 204 }));
    await expect(quitarDeseo(7)).resolves.toBeUndefined();
    expect(fetchFalso).toHaveBeenCalledWith('/api/deseos/7', {
      method: 'DELETE',
    });
  });

  test('lanza un error si la respuesta no es ok', async () => {
    fetchFalso.mockResolvedValue(respuestaJson({ error: 'x' }, 404));
    await expect(quitarDeseo(7)).rejects.toThrow('No se pudo quitar el deseo');
  });
});
