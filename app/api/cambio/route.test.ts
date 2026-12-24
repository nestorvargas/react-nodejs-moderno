/** @jest-environment node */
import { beforeEach, describe, expect, test } from '@jest/globals';
import { NextRequest } from 'next/server';
import { obtenerTasas } from '@/lib/cambio';
import { GET } from './route';

// lib/cambio se simula: no se llama a open.er-api.com
jest.mock('@/lib/cambio', () => ({ obtenerTasas: jest.fn() }));

const tasas = {
  result: 'success' as const,
  time_last_update_utc: 'Mon, 21 Dec 2026 00:00:01 +0000',
  rates: { USD: 1, COP: 4000 },
};

beforeEach(() => {
  jest.mocked(obtenerTasas).mockReset();
  jest.mocked(obtenerTasas).mockResolvedValue(tasas);
});

const pedir = (ruta: string) =>
  GET(new NextRequest(`http://localhost${ruta}`));

describe('GET /api/cambio', () => {
  test('200 con { moneda, tasa, fecha }', async () => {
    const res = await pedir('/api/cambio?moneda=COP');
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      moneda: 'COP',
      tasa: 4000,
      fecha: tasas.time_last_update_utc,
    });
  });

  test('acepta la moneda en minúsculas', async () => {
    const res = await pedir('/api/cambio?moneda=cop');
    expect(res.status).toBe(200);
    expect((await res.json()).moneda).toBe('COP');
  });

  test.each([
    ['sin moneda', '/api/cambio'],
    ['moneda vacía', '/api/cambio?moneda='],
    ['dos letras', '/api/cambio?moneda=CO'],
    ['cuatro letras', '/api/cambio?moneda=COPS'],
    ['con números', '/api/cambio?moneda=C0P'],
  ])('400 con %s', async (_caso, ruta) => {
    const res = await pedir(ruta);
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: 'Moneda inválida' });
    // Si la moneda es inválida ni siquiera se piden las tasas
    expect(obtenerTasas).not.toHaveBeenCalled();
  });

  test('404 si la moneda no existe en la API', async () => {
    const res = await pedir('/api/cambio?moneda=XYZ');
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: 'Moneda no soportada' });
  });

  test('502 si la API externa falla', async () => {
    // El handler hace console.error: lo silenciamos para no
    // ensuciar la salida de las pruebas
    const consola = jest.spyOn(console, 'error').mockImplementation(() => {});
    jest.mocked(obtenerTasas).mockRejectedValue(new Error('sin red'));

    const res = await pedir('/api/cambio?moneda=COP');
    expect(res.status).toBe(502);
    expect(await res.json()).toEqual({ error: 'Tasas no disponibles' });
    expect(consola).toHaveBeenCalled();
    consola.mockRestore();
  });
});
